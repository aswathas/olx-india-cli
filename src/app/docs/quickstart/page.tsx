import { CodeBlock } from "@/components/CodeBlock";

export default function QuickStartPage() {
  return (
    <div className="prose-wise">
      <div className="mb-2 text-sm font-semibold text-[#9fe870] uppercase tracking-wider">
        Getting Started
      </div>
      <h1 className="text-4xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
        Quick Start
      </h1>
      <p className="text-lg text-[#454745] dark:text-[#868685] mb-10 max-w-2xl">
        Get up and running with olx-pp-cli in under 2 minutes. Search, score, and find your next car from the terminal.
      </p>

      {/* Prerequisites */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Prerequisites
        </h2>
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold flex items-center justify-center shrink-0">✓</span>
              <span className="text-[#0e0f0c] dark:text-[#e8ebe6]"><strong>Node.js</strong> 18+ installed</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold flex items-center justify-center shrink-0">✓</span>
              <span className="text-[#0e0f0c] dark:text-[#e8ebe6]"><strong>npm</strong> or <strong>yarn</strong> package manager</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold flex items-center justify-center shrink-0">✓</span>
              <span className="text-[#0e0f0c] dark:text-[#e8ebe6]">A terminal (obviously)</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Installation */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Installation
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-4">
          Install globally via npm:
        </p>
        <CodeBlock code={`npm install -g olx-pp-cli`} />
        <p className="text-[#454745] dark:text-[#868685] mt-4">
          Verify the installation:
        </p>
        <CodeBlock
          code={`olx-pp-cli --version
# Output: 1.0.0`}
        />
      </section>

      {/* First Search */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Your First Search
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-4">
          Search for a used Maruti Swift diesel in Bangalore under ₹5 lakh:
        </p>
        <CodeBlock
          code={`olx-pp-cli cars search \\
  --make Maruti \\
  --model Swift \\
  --fuel diesel \\
  --max-price 500000 \\
  --city Bangalore`}
        />
        <p className="text-[#454745] dark:text-[#868685] mt-6 mb-4">
          Expected output:
        </p>
        <CodeBlock
          language="text"
          code={`🔍 Searching OLX India...

  #   Make      Model     Year   KM       Fuel     Price      City
  ─── ───────── ───────── ────── ──────── ──────── ────────── ──────────
  1   Maruti    Swift     2020   45,000   Diesel   ₹4,20,000  Bangalore
  2   Maruti    Swift     2019   62,000   Diesel   ₹3,85,000  Bangalore
  3   Maruti    Swift     2021   30,000   Diesel   ₹4,75,000  Bangalore
  4   Maruti    Swift     2018   80,000   Diesel   ₹3,20,000  Bangalore
  5   Maruti    Swift     2020   55,000   Diesel   ₹4,50,000  Bangalore

  Found 5 listings in 2.3s`}
        />
      </section>

      {/* Score a Listing */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Score a Listing
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-4">
          Get an AI-powered score for any listing:
        </p>
        <CodeBlock
          code={`olx-pp-cli cars score --id 12345`}
        />
        <p className="text-[#454745] dark:text-[#868685] mt-6 mb-4">
          Output:
        </p>
        <CodeBlock
          language="text"
          code={`📊 Scoring listing #12345...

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
  💡 Service history available`}
        />
      </section>

      {/* Find Deals */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Find Best Deals
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-4">
          Let the CLI find the best picks for you:
        </p>
        <CodeBlock
          code={`olx-pp-cli cars best --make Maruti --model Swift --city Bangalore`}
        />
      </section>

      {/* Next Steps */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Next Steps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="/docs/commands"
            className="block bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[#9fe870] transition-colors group"
          >
            <h3 className="text-lg font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-1 group-hover:text-[#163300]">
              All Commands →
            </h3>
            <p className="text-sm text-[#454745] dark:text-[#868685]">
              Explore all 13 commands with detailed usage guides.
            </p>
          </a>
          <a
            href="/docs/scoring"
            className="block bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[#9fe870] transition-colors group"
          >
            <h3 className="text-lg font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-1">
              Scoring Guide →
            </h3>
            <p className="text-sm text-[#454745] dark:text-[#868685]">
              Understand how the scoring engine evaluates each listing.
            </p>
          </a>
        </div>
      </section>
    </div>
  );
}
