import { NextRequest, NextResponse } from "next/server";

interface CarSearchRequest {
  query: string;
  format?: "json" | "csv";
}

// Simple rate limiting via in-memory store (per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX = 100; // requests per window

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count++;
  return true;
}

// Clean up old entries periodically
if (typeof globalThis !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitMap.entries()) {
      if (now > entry.resetAt) {
        rateLimitMap.delete(key);
      }
    }
  }, RATE_LIMIT_WINDOW);
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const apiKey = request.headers.get("x-api-key");

    // Pro tier bypasses rate limits
    if (!apiKey) {
      if (!checkRateLimit(ip)) {
        return NextResponse.json(
          {
            error: "Rate limit exceeded",
            message: "Free tier limited to 100 requests/hour. Upgrade to Pro for unlimited access.",
            upgrade_url: "/pricing",
          },
          { status: 429 }
        );
      }
    }

    // Parse request body
    let body: CarSearchRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    const { query, format = "json" } = body;

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Missing required field: query (string)" },
        { status: 400 }
      );
    }

    // Parse natural language query into structured filters
    const parsedFilters = parseQuery(query.toLowerCase());

    // Return structured response with parsed filters
    // In production, this would call the actual OLX API via the CLI engine
    const response = {
      results: [],
      count: 0,
      parsed_filters: parsedFilters,
      meta: {
        query: query,
        format: format,
        tier: apiKey ? "pro" : "free",
        timestamp: new Date().toISOString(),
        note: "This is a public API endpoint. Connect the CLI engine for live results.",
      },
    };

    if (format === "csv") {
      const csvHeaders = "id,title,price,score,city,make,model,year,fuel,km\n";
      return new NextResponse(csvHeaders, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": "attachment; filename=car-search.csv",
        },
      });
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Car search API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Parse natural language query into structured filters
function parseQuery(query: string): Record<string, string | number> {
  const filters: Record<string, string | number> = {};

  // Price extraction
  const underMatch = query.match(/under\s+(\d+)\s*(lakh|l|k)?/);
  if (underMatch) {
    let price = parseInt(underMatch[1]);
    if (underMatch[2]?.startsWith("l")) price *= 100000;
    filters.max_price = price;
  }

  const aboveMatch = query.match(/(above|over)\s+(\d+)\s*(lakh|l|k)?/);
  if (aboveMatch) {
    let price = parseInt(aboveMatch[2]);
    if (aboveMatch[2]?.startsWith("l")) price *= 100000;
    filters.min_price = price;
  }

  // City extraction
  const cities = [
    "bangalore", "bengaluru", "delhi", "mumbai", "chennai", "hyderabad",
    "pune", "kolkata", "ahmedabad", "jaipur", "lucknow", "kochi",
    "chandigarh", "indore", "nagpur", "coimbatore", "goa",
  ];
  for (const city of cities) {
    if (query.includes(city)) {
      filters.city = city.charAt(0).toUpperCase() + city.slice(1);
      if (city === "bangalore") filters.city = "Bangalore";
      break;
    }
  }

  // Make extraction
  const makes = [
    "maruti", "hyundai", "tata", "honda", "toyota", "mahindra",
    "kia", "volkswagen", "skoda", "bmw", "mercedes", "audi",
    "renault", "nissan", "ford", "fiat",
  ];
  for (const make of makes) {
    if (query.includes(make)) {
      filters.make = make.charAt(0).toUpperCase() + make.slice(1);
      break;
    }
  }

  // Model extraction
  const models = [
    "swift", "baleno", "brezza", "alto", "wagon", "creta", "i10", "i20",
    "verna", "city", "amaze", "fortuner", "innova", "nexon", "harrier",
    "seltos", "sonet", "polo", "vento", "octavia", "sx4", "dzire",
    "ecosport", "venue", "tiago", "punch", "scorpio", "thar",
  ];
  for (const model of models) {
    if (query.includes(model)) {
      filters.model = model.charAt(0).toUpperCase() + model.slice(1);
      break;
    }
  }

  // Fuel type
  if (query.includes("petrol")) filters.fuel = "Petrol";
  if (query.includes("diesel")) filters.fuel = "Diesel";
  if (query.includes("cng")) filters.fuel = "CNG";
  if (query.includes("electric") || query.includes("ev")) filters.fuel = "Electric";

  // Body type
  if (query.includes("sedan")) filters.body_type = "Sedan";
  if (query.includes("suv")) filters.body_type = "SUV";
  if (query.includes("hatchback") || query.includes("hatch")) filters.body_type = "Hatchback";
  if (query.includes("muv") || query.includes("mpv")) filters.body_type = "MUV";

  // Year
  const yearMatch = query.match(/(20\d{2})/);
  if (yearMatch) {
    filters.year = parseInt(yearMatch[1]);
  }

  // Color
  const colors = ["red", "white", "black", "blue", "silver", "grey", "gray", "green", "orange"];
  for (const color of colors) {
    if (query.includes(color)) {
      filters.color = color.charAt(0).toUpperCase() + color.slice(1);
      break;
    }
  }

  return filters;
}

// GET endpoint for quick searches
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");
  const format = searchParams.get("format") || "json";

  if (!query) {
    return NextResponse.json(
      {
        error: "Missing query parameter: q",
        usage: "GET /api/car-search?q=Maruti+Swift+under+5+lakh+in+Bangalore&format=json",
        post_usage: "POST /api/car-search with body { query: string, format?: 'json' | 'csv' }",
      },
      { status: 400 }
    );
  }

  // Reuse the POST handler logic
  const postRequest = new NextRequest(request.url, {
    method: "POST",
    headers: request.headers,
    body: JSON.stringify({ query, format }),
  });

  return POST(postRequest);
}
