import Link from "next/link";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Smart Search",
    desc: "13 filters including make, model, fuel type, price range, city, and year. Find exactly what you want.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "AI Scoring",
    desc: "Every listing scored 0-100 on price fairness, age, km wear, owners, and trust signals. No more guesswork.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Price Trends",
    desc: "Weekly price trends for any make and model. Know if the price is going up or down before you buy.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Deal Detection",
    desc: "Automatically finds underpriced cars compared to market average. Never miss a bargain again.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: "Live Watch",
    desc: "Monitor for new listings that match your criteria. Get notified when your dream car appears.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    title: "Offline Search",
    desc: "Sync listings to a local DB and search full-text offline. No internet needed after sync.",
  },
];

const steps = [
  {
    num: "01",
    title: "Search",
    desc: "Use powerful filters to search through thousands of listings across Indian cities.",
  },
  {
    num: "02",
    title: "Score",
    desc: "AI scores every listing 0-100. See price fairness, age, km wear, and trust at a glance.",
  },
  {
    num: "03",
    title: "Buy",
    desc: "Compare top picks, track price trends, and buy with confidence.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0e0f0c]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(159,232,112,0.12)_0%,_transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(159,232,112,0.06)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28">
          <div className="max-w-4xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
              v1.0 — Now Available
            </div>
            <h1 className="text-[clamp(2.5rem,8vw,7.88rem)] font-black leading-[0.85] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
              Search. Score. Track.
              <br />
              <span className="text-[#9fe870]">Used Cars</span> on OLX India.
            </h1>
            <p className="text-lg sm:text-xl text-[#454745] dark:text-[#868685] max-w-2xl mb-10 leading-relaxed">
              A CLI that finds the best second-hand car deals from OLX India — with AI-powered scoring, price trends, and deal detection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/docs/quickstart"
                className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
              >
                Get Started
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/docs/commands"
                className="inline-flex items-center bg-[rgba(22,51,0,0.08)] dark:bg-[rgba(159,232,112,0.08)] text-[#0e0f0c] dark:text-[#e8ebe6] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
              >
                View Commands
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
              Everything you need to find the best deal
            </h2>
            <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl mx-auto">
              13 powerful commands that cover every step of your car buying journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#0e0f0c] rounded-[30px] p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[#9fe870] transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">
                  {f.title}
                </h3>
                <p className="text-[#454745] dark:text-[#868685] text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-white dark:bg-[#0e0f0c] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
              How it works
            </h2>
            <p className="text-lg text-[#454745] dark:text-[#868685]">
              Three steps to your next car.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl sm:text-8xl font-black text-[#e2f6d5] dark:text-[rgba(159,232,112,0.15)] leading-none mb-4">
                  {s.num}
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">
                  {s.title}
                </h3>
                <p className="text-[#454745] dark:text-[#868685] leading-relaxed max-w-xs mx-auto">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link
              href="/docs/quickstart"
              className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              Start Searching Now
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why This Is Better Than OLX */}
      <section className="bg-[#0e0f0c] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#e8ebe6] mb-4">
              Why This Is Better Than <span className="text-[#9fe870]">OLX</span>
            </h2>
            <p className="text-lg text-[#868685] max-w-2xl mx-auto">
              OLX shows listings. We help you make decisions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Scoring Engine", desc: "Every car scored 0-100 on price, age, KM, and trust. OLX doesn't offer this." },
              { title: "Best Picks", desc: "Top 5 cars with auto-generated reasons. OLX just shows a list." },
              { title: "Deal Detection", desc: "Finds cars priced below market average. OLX has no concept of this." },
              { title: "Price Trends", desc: "Track how prices change over time. OLX shows current price only." },
              { title: "AI Search", desc: "Describe what you want in plain English. OLX requires manual filters." },
              { title: "Offline Mode", desc: "Sync listings, search without internet. OLX needs connectivity." },
              { title: "Seller Intel", desc: "Spot dealers masquerading as individuals. OLX shows a badge only." },
              { title: "AI Integration", desc: "Connect to Claude, ChatGPT, or any AI via MCP. OLX has none." },
            ].map((item, i) => (
              <div key={i} className="bg-[#1a1b18] rounded-[20px] p-5 border border-[#2a2b28] hover:border-[#9fe870] transition-colors">
                <h3 className="text-sm font-bold text-[#9fe870] mb-2">{item.title}</h3>
                <p className="text-xs text-[#868685] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/about"
              className="inline-flex items-center bg-[rgba(159,232,112,0.1)] text-[#e8ebe6] font-semibold text-sm px-6 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              See Full Comparison
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Use With Your AI */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
              Use With Your <span className="text-[#9fe870]">AI</span>
            </h2>
            <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl mx-auto">
              Connect to any MCP-compatible AI agent. Search, score, and find deals — all from your chat.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { icon: "🟠", name: "Claude", desc: "Claude Code & Desktop" },
              { icon: "🟣", name: "OpenAI", desc: "ChatGPT & GPT-4" },
              { icon: "🔵", name: "Gemini", desc: "Google Gemini" },
              { icon: "🟢", name: "DeepSeek", desc: "DeepSeek AI" },
            ].map((provider) => (
              <div key={provider.name} className="bg-white dark:bg-[#0e0f0c] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] text-center hover:border-[#9fe870] transition-colors">
                <div className="text-4xl mb-3">{provider.icon}</div>
                <p className="font-bold text-[#0e0f0c] dark:text-[#e8ebe6] text-sm">{provider.name}</p>
                <p className="text-xs text-[#454745] dark:text-[#868685] mt-1">{provider.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-[30px] p-6 border border-[#2a2b28] max-w-2xl mx-auto mb-8">
            <p className="text-sm text-[#868685] mb-3">One command to connect:</p>
            <pre className="overflow-x-auto">
              <code className="text-sm text-[#9fe870] font-mono">npx olx-india-cli setup-claude</code>
            </pre>
          </div>
          <div className="text-center">
            <Link
              href="/docs/ai-integration"
              className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              Setup Guide
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="bg-white dark:bg-[#0e0f0c] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
            Free to use. <span className="text-[#9fe870]">Pro</span> features from $9/mo.
          </h2>
          <p className="text-lg text-[#454745] dark:text-[#868685] mb-8 max-w-xl mx-auto">
            All 13 CLI commands, MCP server, and scoring engine are free forever. Upgrade for price alerts, web dashboard, and unlimited API access.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              View Pricing
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Open Source */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 bg-white dark:bg-[#0e0f0c] rounded-full px-6 py-3 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <svg className="w-6 h-6 text-[#0e0f0c] dark:text-[#e8ebe6]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">Open Source on GitHub</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#9fe870] hover:underline"
            >
              View Repo →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0e0f0c] py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#e8ebe6] mb-4">
            Ready to find your next car?
          </h2>
          <p className="text-lg text-[#868685] mb-10 max-w-xl mx-auto">
            Install in seconds. Search thousands of listings. Score every deal. All from your terminal.
          </p>
          <div className="bg-[#1a1b18] rounded-2xl p-4 sm:p-6 max-w-lg mx-auto mb-10 border border-[#2a2b28]">
            <code className="text-[#9fe870] font-mono text-sm sm:text-base">
              npm install -g olx-pp-cli
            </code>
          </div>
          <Link
            href="/docs/quickstart"
            className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            Read the Docs
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
