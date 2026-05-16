"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";

interface Command {
  name: string;
  shortDesc: string;
  description: string;
  usage: string;
  flags: { name: string; desc: string }[];
  example: string;
  output: string;
  category: string;
}

const commands: Command[] = [
  {
    name: "cars search",
    shortDesc: "Search with 13 car filters",
    description:
      "Search OLX India for used cars using powerful filters. Supports make, model, fuel type, price range, city, year range, km range, transmission, owners, body type, and color. Returns a paginated table of matching listings.",
    usage: "olx-pp-cli cars search [options]",
    flags: [
      { name: "--make <string>", desc: "Car manufacturer (e.g., Maruti, Hyundai)" },
      { name: "--model <string>", desc: "Car model (e.g., Swift, Creta)" },
      { name: "--fuel <type>", desc: "Fuel type: petrol, diesel, cng, electric" },
      { name: "--min-price <number>", desc: "Minimum price in INR" },
      { name: "--max-price <number>", desc: "Maximum price in INR" },
      { name: "--city <string>", desc: "City to search in" },
      { name: "--year <number>", desc: "Specific year or range (e.g., 2019-2022)" },
      { name: "--min-km <number>", desc: "Minimum kilometers driven" },
      { name: "--max-km <number>", desc: "Maximum kilometers driven" },
      { name: "--transmission <type>", desc: "manual or automatic" },
      { name: "--owners <number>", desc: "Maximum number of previous owners" },
      { name: "--body <type>", desc: "Body type: hatchback, sedan, suv, etc." },
      { name: "--color <string>", desc: "Car color" },
    ],
    example: `olx-pp-cli cars search \\
  --make Maruti --model Swift \\
  --fuel diesel --max-price 500000 \\
  --city Bangalore`,
    output: `🔍 Searching OLX India...

  #   Make      Model     Year   KM       Fuel     Price      City
  ─── ───────── ───────── ────── ──────── ──────── ────────── ──────────
  1   Maruti    Swift     2020   45,000   Diesel   ₹4,20,000  Bangalore
  2   Maruti    Swift     2019   62,000   Diesel   ₹3,85,000  Bangalore
  3   Maruti    Swift     2021   30,000   Diesel   ₹4,75,000  Bangalore

  Found 3 listings in 1.8s`,
    category: "Search & Discovery",
  },
  {
    name: "cars show",
    shortDesc: "View listing details",
    description:
      "View full details of a specific car listing including all specifications, seller info, price history, and photos. Provides a comprehensive overview of a single listing.",
    usage: "olx-pp-cli cars show --id <listing-id>",
    flags: [
      { name: "--id <string>", desc: "Listing ID from search results" },
      { name: "--json", desc: "Output in JSON format" },
    ],
    example: `olx-pp-cli cars show --id abc123def456`,
    output: `📋 Listing Details

  Maruti Swift VDI - 2020
  ─────────────────────────
  Price:      ₹4,20,000
  KM Driven:  45,000 km
  Fuel:       Diesel
  Year:       2020
  Owners:     1st Owner
  Location:   Bangalore, Karnataka
  Posted:     3 days ago

  Features: ABS, Airbags, Power Steering, AC,
  Music System, Alloy Wheels

  📞 Seller: Rahul K.
  ⭐ Seller Rating: 4.5/5`,
    category: "Search & Discovery",
  },
  {
    name: "cars sync",
    shortDesc: "Sync to local DB",
    description:
      "Sync search results to a local SQLite database for offline access. Allows you to build a local catalog of listings and query them anytime without internet.",
    usage: "olx-pp-cli cars sync [options]",
    flags: [
      { name: "--make <string>", desc: "Filter by make before syncing" },
      { name: "--city <string>", desc: "Filter by city before syncing" },
      { name: "--all", desc: "Sync all listings from recent searches" },
    ],
    example: `olx-pp-cli cars sync --make Maruti --city Bangalore`,
    output: `🔄 Syncing listings to local database...

  ✓ Synced 47 listings
  ✓ Updated 12 existing records
  ✓ Added 35 new records

  Database: ~/.olx-pp-cli/listings.db (2.4 MB)`,
    category: "Local Power",
  },
  {
    name: "cars ask",
    shortDesc: "Natural language search",
    description:
      "Search for cars using natural language. Just describe what you're looking for in plain English and the CLI will convert it into the right filters.",
    usage: 'olx-pp-cli cars ask "<your query>"',
    flags: [
      { name: '"<query>"', desc: "Natural language description of what you want" },
    ],
    example: 'olx-pp-cli cars ask "affordable diesel hatchback in Delhi under 4 lakh"',
    output: `🤖 Understanding your query...

  Parsed filters:
  • Body type: Hatchback
  • Fuel: Diesel
  • City: Delhi
  • Max price: ₹4,00,000

  #   Make      Model     Year   KM       Price
  ─── ───────── ───────── ────── ──────── ──────────
  1   Maruti    Swift     2018   72,000   ₹3,50,000
  2   Hyundai   i20       2019   65,000   ₹3,80,000
  3   Tata      Tiago     2020   40,000   ₹3,95,000`,
    category: "Search & Discovery",
  },
  {
    name: "cars best",
    shortDesc: "Top 5 best picks with reasons",
    description:
      "Get the top 5 best car picks based on your criteria. Each pick comes with a detailed reason explaining why it's recommended, considering price, condition, and market value.",
    usage: "olx-pp-cli cars best [options]",
    flags: [
      { name: "--make <string>", desc: "Filter by make" },
      { name: "--model <string>", desc: "Filter by model" },
      { name: "--city <string>", desc: "Filter by city" },
      { name: "--budget <number>", desc: "Maximum budget in INR" },
    ],
    example: `olx-pp-cli cars best --make Maruti --model Swift --city Bangalore`,
    output: `🏆 Top 5 Picks — Maruti Swift in Bangalore

  1. 2020 VDI | ₹4,20,000 | Score: 88
     → Best value: 8% below market, single owner

  2. 2021 ZXI | ₹4,75,000 | Score: 85
     → Newest option with lowest KM (30k)

  3. 2019 VDI | ₹3,85,000 | Score: 82
     → Budget pick, great condition for the year

  4. 2020 VXI | ₹4,50,000 | Score: 79
     → Petrol variant, fuel-efficient for city use

  5. 2018 LDI | ₹3,20,000 | Score: 74
     → Most affordable, higher KM but well maintained`,
    category: "Decision Intelligence",
  },
  {
    name: "cars score",
    shortDesc: "Score listing 0-100",
    description:
      "Score any car listing from 0 to 100 based on 5 weighted factors: Price Fairness (40%), Age (20%), KM Wear (20%), Owners (10%), and Trust Signals (10%). Get a detailed breakdown of each factor.",
    usage: "olx-pp-cli cars score --id <listing-id>",
    flags: [
      { name: "--id <string>", desc: "Listing ID to score" },
      { name: "--verbose", desc: "Show detailed breakdown" },
    ],
    example: `olx-pp-cli cars score --id abc123 --verbose`,
    output: `📊 Scoring listing #abc123...

  Score: 82/100 — GREAT DEAL

  ┌─────────────────┬────────┬──────────┐
  │ Factor          │ Weight │ Score    │
  ├─────────────────┼────────┼──────────┤
  │ Price Fairness  │  40%   │ 35/40    │
  │ Age             │  20%   │ 16/20    │
  │ KM Wear         │  20%   │ 14/20    │
  │ Owners          │  10%   │  9/10    │
  │ Trust Signals   │  10%   │  8/10    │
  └─────────────────┴────────┴──────────┘

  💡 Price is 8% below market average
  💡 Single owner vehicle
  💡 Service history available`,
    category: "Decision Intelligence",
  },
  {
    name: "cars deals",
    shortDesc: "Find underpriced cars",
    description:
      "Automatically detect underpriced listings by comparing asking prices against market averages. Finds listings that are priced significantly below their fair value.",
    usage: "olx-pp-cli cars deals [options]",
    flags: [
      { name: "--make <string>", desc: "Filter by make" },
      { name: "--city <string>", desc: "Filter by city" },
      { name: "--threshold <number>", desc: "Min % below market (default: 10)" },
    ],
    example: `olx-pp-cli cars deals --city Bangalore --threshold 15`,
    output: `💰 Underpriced Listings — Bangalore (>15% below market)

  #   Car                Price      Market     Savings   Score
  ─── ────────────────── ────────── ────────── ───────── ──────
  1   Hyundai i20 2019   ₹3,50,000  ₹4,20,000  -16.7%    85
  2   Maruti Swift 2020  ₹3,80,000  ₹4,50,000  -15.6%    82
  3   Honda City 2018    ₹4,90,000  ₹5,80,000  -15.5%    78

  3 deals found! 🎯`,
    category: "Price Intelligence",
  },
  {
    name: "cars trends",
    shortDesc: "Price trends by week",
    description:
      "Track weekly price trends for any car make and model. See how prices have moved over the past weeks to help you time your purchase.",
    usage: "olx-pp-cli cars trends [options]",
    flags: [
      { name: "--make <string>", desc: "Car make" },
      { name: "--model <string>", desc: "Car model" },
      { name: "--city <string>", desc: "Filter by city" },
      { name: "--weeks <number>", desc: "Number of weeks to show (default: 8)" },
    ],
    example: `olx-pp-cli cars trends --make Maruti --model Swift --city Bangalore`,
    output: `📈 Price Trends — Maruti Swift, Bangalore

  Week        Avg Price   Change   Listings
  ─────────── ─────────── ──────── ─────────
  This week   ₹4,35,000   -2.1%    18
  Week -1     ₹4,44,500   +1.3%    22
  Week -2     ₹4,38,800   -0.8%    20
  Week -3     ₹4,42,400   +2.5%    25
  Week -4     ₹4,31,500   -1.2%    19

  📉 Trend: Slightly decreasing (-0.1% avg/week)
  💡 Good time to buy — prices are softening`,
    category: "Price Intelligence",
  },
  {
    name: "cars market",
    shortDesc: "Market summary",
    description:
      "Get a comprehensive market summary for a specific car segment. Includes average prices, listing counts, fastest-selling models, and market health indicators.",
    usage: "olx-pp-cli cars market [options]",
    flags: [
      { name: "--make <string>", desc: "Filter by make" },
      { name: "--city <string>", desc: "Filter by city" },
      { name: "--segment <type>", desc: "hatchback, sedan, suv, etc." },
    ],
    example: `olx-pp-cli cars market --city Bangalore`,
    output: `📊 Market Summary — Bangalore

  Total Listings:    2,847
  Avg Price:         ₹5,42,000
  Median Price:      ₹4,80,000
  New This Week:     +234

  Top Makes:
  1. Maruti Suzuki    (892 listings, avg ₹3.8L)
  2. Hyundai          (634 listings, avg ₹5.2L)
  3. Honda            (312 listings, avg ₹6.1L)

  Fastest Selling:    Maruti Swift (avg 4.2 days)
  Best Value:         Tata Tiago (₹3.2L avg, high scores)`,
    category: "Price Intelligence",
  },
  {
    name: "cars watch",
    shortDesc: "Monitor for new listings",
    description:
      "Watch for new listings that match your criteria. Runs in the background and alerts you when a new matching car is posted. Perfect for catching the best deals early.",
    usage: "olx-pp-cli cars watch [options]",
    flags: [
      { name: "--make <string>", desc: "Filter by make" },
      { name: "--model <string>", desc: "Filter by model" },
      { name: "--city <string>", desc: "Filter by city" },
      { name: "--max-price <number>", desc: "Maximum price" },
      { name: "--interval <minutes>", desc: "Check interval (default: 15)" },
    ],
    example: `olx-pp-cli cars watch --make Hyundai --model Creta --city Mumbai --max-price 800000`,
    output: `👁️ Watching for new listings...

  Filters:
  • Make: Hyundai Creta
  • City: Mumbai
  • Max Price: ₹8,00,000
  • Check interval: 15 min

  Watching... (Press Ctrl+C to stop)

  [14:32] 🆕 New listing found!
  Hyundai Creta SX 2021 | ₹7,50,000 | 42,000 km
  → Score: 86/100 — GREAT DEAL
  → https://olx.in/listing/xyz789`,
    category: "Monitoring",
  },
  {
    name: "cars compare",
    shortDesc: "Compare listings with scores",
    description:
      "Compare multiple listings side by side with scores. See how each listing stacks up against the others on price, condition, and value.",
    usage: "olx-pp-cli cars compare --ids <id1,id2,id3>",
    flags: [
      { name: "--ids <id1,id2,...>", desc: "Comma-separated listing IDs to compare" },
      { name: "--sort <field>", desc: "Sort by: score, price, year, km" },
    ],
    example: `olx-pp-cli cars compare --ids abc123,def456,ghi789`,
    output: `⚖️ Comparing 3 Listings

  Metric       abc123        def456        ghi789
  ──────────── ───────────── ───────────── ─────────────
  Car          Swift VDI     Swift ZXI     Swift VXI
  Year         2020          2021          2020
  Price        ₹4,20,000     ₹4,75,000     ₹4,50,000
  KM           45,000        30,000        55,000
  Owners       1st           1st           2nd
  ──────────── ───────────── ───────────── ─────────────
  Score        82/100        88/100        74/100
  Price/value  ★★★★☆         ★★★★★         ★★★☆☆

  🏆 Winner: def456 — Best overall score (88)`,
    category: "Decision Intelligence",
  },
  {
    name: "cars seller",
    shortDesc: "Seller intel",
    description:
      "Get intelligence on a seller including their listing history, response rate, rating, and trust signals. Know who you're buying from before making contact.",
    usage: "olx-pp-cli cars seller --id <listing-id>",
    flags: [
      { name: "--id <string>", desc: "Listing ID to check seller" },
      { name: "--seller <string>", desc: "Seller ID directly" },
    ],
    example: `olx-pp-cli cars seller --id abc123`,
    output: `👤 Seller Intelligence

  Name:         Rahul K.
  Member Since: Jan 2022
  Rating:       ⭐ 4.5/5 (12 reviews)
  Response:     Usually within 2 hours

  Listing History:
  • 8 cars sold in last 6 months
  • Avg asking price: ₹4.2L
  • Avg days to sell: 5.3 days

  Trust Signals: ✅ Verified phone  ✅ Aadhaar
  Warning Signs: None detected
  Risk Level:    🟢 Low

  💡 Legitimate seller with good track record`,
    category: "Local Power",
  },
  {
    name: "cars offline",
    shortDesc: "Offline full-text search",
    description:
      "Search through your locally synced listings database without an internet connection. Supports full-text search across all fields.",
    usage: `olx-pp-cli cars offline "<search query>"`,
    flags: [
      { name: '"<query>"', desc: "Full-text search query" },
      { name: "--limit <number>", desc: "Max results to show (default: 10)" },
    ],
    example: `olx-pp-cli cars offline "white maruti automatic bangalore"`,
    output: `📂 Searching local database...

  Found 4 matches in 0.02s (offline)

  #   Make      Model     Year   Transmission  Color   Price
  ─── ───────── ───────── ────── ───────────── ─────── ──────────
  1   Maruti    Celerio   2021   Automatic     White   ₹5,20,000
  2   Maruti    WagonR    2020   Automatic     White   ₹4,80,000
  3   Maruti    Alto      2019   Automatic     White   ₹3,90,000
  4   Maruti    Swift     2020   Automatic     White   ₹5,60,000

  💾 Using cached data from 2 hours ago`,
    category: "Local Power",
  },
];

function CommandCard({ cmd }: { cmd: Command }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-[#0e0f0c] rounded-[20px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-hidden hover:border-[#9fe870] transition-colors">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-6 sm:p-8 flex items-start justify-between gap-4 cursor-pointer"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <code className="text-lg sm:text-xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">
              {cmd.name}
            </code>
            <span className="px-2.5 py-0.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] text-xs font-semibold">
              {cmd.category}
            </span>
          </div>
          <p className="text-[#454745] dark:text-[#868685] text-sm">
            {cmd.shortDesc}
          </p>
        </div>
        <svg
          className={`w-6 h-6 text-[#868685] shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-6 sm:px-8 pb-8 space-y-6 border-t border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28] pt-6">
          <p className="text-[#454745] dark:text-[#868685] leading-relaxed">
            {cmd.description}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Usage</h4>
            <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-xl p-4 border border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28]">
              <code className="text-sm text-[#0e0f0c] dark:text-[#9fe870] font-mono">{cmd.usage}</code>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">Flags</h4>
            <div className="space-y-2">
              {cmd.flags.map((f, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <code className="shrink-0 text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2 py-0.5 rounded-md font-mono text-xs">
                    {f.name}
                  </code>
                  <span className="text-[#454745] dark:text-[#868685]">{f.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Example</h4>
            <CodeBlock code={cmd.example} />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Output</h4>
            <CodeBlock language="text" code={cmd.output} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CommandsPage() {
  const categories = [
    "All",
    "Search & Discovery",
    "Decision Intelligence",
    "Price Intelligence",
    "Monitoring",
    "Local Power",
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? commands
      : commands.filter((c) => c.category === activeCategory);

  return (
    <div>
      <div className="mb-2 text-sm font-semibold text-[#9fe870] uppercase tracking-wider">
        Reference
      </div>
      <h1 className="text-4xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
        Commands Reference
      </h1>
      <p className="text-lg text-[#454745] dark:text-[#868685] mb-8 max-w-2xl">
        All 13 commands available in olx-pp-cli. Click any command to expand its full usage, flags, and examples.
      </p>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat
                ? "bg-[#9fe870] text-[#163300] scale-105"
                : "bg-[rgba(22,51,0,0.08)] dark:bg-[rgba(159,232,112,0.08)] text-[#0e0f0c] dark:text-[#e8ebe6] hover:scale-105"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Command cards */}
      <div className="space-y-4">
        {filtered.map((cmd) => (
          <CommandCard key={cmd.name} cmd={cmd} />
        ))}
      </div>
    </div>
  );
}
