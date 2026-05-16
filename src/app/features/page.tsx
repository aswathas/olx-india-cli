import { CodeBlock } from "@/components/CodeBlock";

interface FeatureGroup {
  category: string;
  color: string;
  icon: React.ReactNode;
  features: {
    name: string;
    command: string;
    desc: string;
    example: string;
  }[];
}

const featureGroups: FeatureGroup[] = [
  {
    category: "Search & Discovery",
    color: "#9fe870",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    features: [
      {
        name: "cars search",
        command: "search",
        desc: "Search with 13 powerful filters including make, model, fuel, price, city, year, km, transmission, owners, body type, and color. Paginated results with sorting.",
        example: `olx-pp-cli cars search \\
  --make Maruti --model Swift \\
  --fuel diesel --max-price 500000 \\
  --city Bangalore`,
      },
      {
        name: "cars ask",
        command: "ask",
        desc: "Natural language search powered by AI. Just describe what you want in plain English — the CLI converts it into structured filters automatically.",
        example: `olx-pp-cli cars ask "affordable diesel hatchback in Delhi under 4 lakh"`,
      },
      {
        name: "cars show",
        command: "show",
        desc: "View complete listing details including specs, seller info, price history, and features. Everything you need to evaluate a car at a glance.",
        example: `olx-pp-cli cars show --id abc123def456`,
      },
      {
        name: "cars sync",
        command: "sync",
        desc: "Sync search results to a local SQLite database for offline access. Build your own catalog and query listings anytime without internet.",
        example: `olx-pp-cli cars sync --make Maruti --city Bangalore`,
      },
    ],
  },
  {
    category: "Decision Intelligence",
    color: "#9fe870",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    features: [
      {
        name: "cars score",
        command: "score",
        desc: "Score any listing 0-100 using a weighted algorithm: Price Fairness (40%), Age (20%), KM Wear (20%), Owners (10%), Trust Signals (10%). No more guesswork.",
        example: `olx-pp-cli cars score --id abc123 --verbose`,
      },
      {
        name: "cars best",
        command: "best",
        desc: "Get top 5 best picks with AI reasoning. Each pick includes a detailed explanation of why it's recommended based on price, condition, and market position.",
        example: `olx-pp-cli cars best --make Maruti --model Swift --city Bangalore`,
      },
      {
        name: "cars compare",
        command: "compare",
        desc: "Compare multiple listings side by side with scores. See how each stacks up on price, condition, age, and overall value. Pick the winner with confidence.",
        example: `olx-pp-cli cars compare --ids abc123,def456,ghi789`,
      },
    ],
  },
  {
    category: "Price Intelligence",
    color: "#9fe870",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    features: [
      {
        name: "cars deals",
        command: "deals",
        desc: "Automatically find underpriced cars by comparing asking prices against market averages. Set your own threshold and never miss a bargain.",
        example: `olx-pp-cli cars deals --city Bangalore --threshold 15`,
      },
      {
        name: "cars trends",
        command: "trends",
        desc: "Track weekly price trends for any make and model. See if prices are rising or falling to help you time your purchase perfectly.",
        example: `olx-pp-cli cars trends --make Maruti --model Swift --city Bangalore`,
      },
      {
        name: "cars market",
        command: "market",
        desc: "Get a comprehensive market summary including average prices, listing counts, fastest-selling models, and market health indicators for your city.",
        example: `olx-pp-cli cars market --city Bangalore`,
      },
    ],
  },
  {
    category: "Monitoring",
    color: "#9fe870",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    features: [
      {
        name: "cars watch",
        command: "watch",
        desc: "Monitor for new listings that match your criteria. Runs in the background and alerts you when new matching cars are posted. Be the first to know.",
        example: `olx-pp-cli cars watch --make Hyundai --model Creta --city Mumbai`,
      },
    ],
  },
  {
    category: "Local Power",
    color: "#9fe870",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    features: [
      {
        name: "cars offline",
        command: "offline",
        desc: "Search your local listings database without internet. Full-text search across all synced data. Instant results, no connection needed.",
        example: `olx-pp-cli cars offline "white maruti automatic bangalore"`,
      },
      {
        name: "cars seller",
        command: "seller",
        desc: "Get intelligence on any seller including listing history, response rate, ratings, and trust signals. Know who you're buying from.",
        example: `olx-pp-cli cars seller --id abc123`,
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-white dark:bg-[#0e0f0c]">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="max-w-3xl">
          <div className="mb-2 text-sm font-semibold text-[#9fe870] uppercase tracking-wider">
            Features
          </div>
          <h1 className="text-4xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
            13 Commands. One Mission.
          </h1>
          <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl">
            From search to score, from trends to tracking — every tool you need to find the best used car deal in India.
          </p>
        </div>
      </section>

      {/* Feature groups */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16">
        {featureGroups.map((group, gi) => (
          <div key={gi}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] flex items-center justify-center">
                {group.icon}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">
                {group.category}
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {group.features.map((feat, fi) => (
                <div
                  key={fi}
                  className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-8 border border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28] hover:border-[#9fe870] transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <code className="text-lg font-black text-[#0e0f0c] dark:text-[#9fe870]">
                      {feat.name}
                    </code>
                  </div>
                  <p className="text-[#454745] dark:text-[#868685] text-sm leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                  <CodeBlock code={feat.example} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
