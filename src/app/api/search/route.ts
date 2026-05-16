import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const CLI_PATH = "/home/aswath/printing-press/library/olx/olx-pp-cli";
const CLI_TIMEOUT = 30000;

interface CarListing {
  id?: string;
  title?: string;
  price?: number;
  priceText?: string;
  location?: string;
  city?: string;
  year?: number;
  fuel?: string;
  transmission?: string;
  km?: number;
  kmText?: string;
  owners?: number;
  ownerText?: string;
  url?: string;
  imageUrl?: string;
  score?: number;
  [key: string]: unknown;
}

interface SearchResponse {
  results: CarListing[];
  deals: CarListing[];
  parsed: {
    make?: string;
    model?: string;
    fuel?: string;
    city?: string;
    maxPrice?: number;
    minPrice?: number;
    year?: number;
    owners?: number;
    transmission?: string;
    [key: string]: unknown;
  };
  error?: string;
}

function parseCliOutput(stdout: string): {
  results: CarListing[];
  parsed: SearchResponse["parsed"];
} {
  try {
    const data = JSON.parse(stdout);

    // Handle various possible CLI output formats
    const results: CarListing[] = data.results || data.listings || data.cars || (Array.isArray(data) ? data : []);
    const parsed = data.parsed || data.filters || data.query || {};

    return { results, parsed };
  } catch {
    // If JSON parse fails, return empty
    return { results: [], parsed: {} };
  }
}

function detectMake(query: string): string | null {
  const makes = [
    "Maruti", "Suzuki", "Hyundai", "Honda", "Toyota", "Tata", "Mahindra",
    "Kia", "Volkswagen", "Skoda", "BMW", "Mercedes", "Audi", "Nissan",
    "Renault", "Ford", "Fiat", "MG", "Jeep", "Volvo",
  ];

  const lower = query.toLowerCase();
  for (const make of makes) {
    if (lower.includes(make.toLowerCase())) {
      return make;
    }
  }

  // Common shorthand
  if (lower.includes("swift")) return "Maruti";
  if (lower.includes("creta")) return "Hyundai";
  if (lower.includes("city") && !lower.includes("city ")) return "Honda";
  if (lower.includes("fortuner")) return "Toyota";
  if (lower.includes("innova")) return "Toyota";
  if (lower.includes("alto")) return "Maruti";
  if (lower.includes("baleno")) return "Maruti";
  if (lower.includes("wagon")) return "Maruti";
  if (lower.includes("brezza") || lower.includes("vitara")) return "Maruti";
  if (lower.includes("seltos")) return "Kia";
  if (lower.includes("sonet")) return "Kia";
  if (lower.includes("i10") || lower.includes("i20")) return "Hyundai";
  if (lower.includes("verna")) return "Hyundai";
  if (lower.includes("civic")) return "Honda";
  if (lower.includes("amaze")) return "Honda";
  if (lower.includes("nexon")) return "Tata";
  if (lower.includes("harrier")) return "Tata";
  if (lower.includes("safari")) return "Tata";
  if (lower.includes("punch")) return "Tata";
  if (lower.includes("xuv")) return "Mahindra";
  if (lower.includes("thar")) return "Mahindra";
  if (lower.includes("scorpio")) return "Mahindra";
  if (lower.includes("polo")) return "Volkswagen";
  if (lower.includes("rapid")) return "Skoda";
  if (lower.includes("kushaq")) return "Skoda";

  return null;
}

async function runCliCommand(
  args: string[]
): Promise<{ stdout: string; stderr: string }> {
  try {
    const { stdout, stderr } = await execFileAsync(CLI_PATH, args, {
      timeout: CLI_TIMEOUT,
      maxBuffer: 10 * 1024 * 1024, // 10MB buffer for large results
    });
    return { stdout, stderr };
  } catch (error: unknown) {
    const err = error as { stdout?: string; stderr?: string; message?: string };
    // CLI may write partial output even on non-zero exit
    if (err.stdout) {
      return { stdout: err.stdout, stderr: err.stderr || "" };
    }
    throw error;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const query = body.query as string;

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { error: "Query is required", results: [], deals: [], parsed: {} } satisfies SearchResponse,
        { status: 400 }
      );
    }

    const trimmedQuery = query.trim();

    // Step 1: Run the main search
    const { stdout } = await runCliCommand(["cars", "ask", trimmedQuery, "--json"]);
    const { results, parsed } = parseCliOutput(stdout);

    // Step 2: Optionally run deals command if a make is detected
    let deals: CarListing[] = [];
    const detectedMake = parsed.make || detectMake(trimmedQuery);
    if (detectedMake) {
      try {
        const dealsArgs = ["cars", "deals", "--make", detectedMake, "--json"];
        const dealsResult = await runCliCommand(dealsArgs);
        const dealsParsed = parseCliOutput(dealsResult.stdout);
        deals = dealsParsed.results;
      } catch {
        // Deals are optional, don't fail the whole request
      }
    }

    const response: SearchResponse = {
      results,
      deals,
      parsed: {
        ...parsed,
        make: parsed.make || detectedMake || undefined,
      },
    };

    return NextResponse.json(response);
  } catch (error: unknown) {
    console.error("Search API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";

    // Check for timeout
    if (message.includes("ETIMEDOUT") || message.includes("timed out")) {
      return NextResponse.json(
        { error: "Search timed out. Please try a simpler query.", results: [], deals: [], parsed: {} } satisfies SearchResponse,
        { status: 408 }
      );
    }

    return NextResponse.json(
      { error: "Failed to search. Please try again.", results: [], deals: [], parsed: {} } satisfies SearchResponse,
      { status: 500 }
    );
  }
}
