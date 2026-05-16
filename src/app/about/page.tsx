import Link from "next/link";

const advantages = [
  {
    title: "Scoring Engine",
    desc: "Every car gets a 0-100 score based on price fairness, age, KM, owners, and trust signals. OLX doesn't offer this.",
    olx: false,
    us: true,
  },
  {
    title: "Best Pick Recommendations",
    desc: "Top 5 cars with auto-generated reasons. OLX just shows a list.",
    olx: false,
    us: true,
  },
  {
    title: "Deal Detection",
    desc: "Automatically finds cars priced below market average. OLX has no concept of this.",
    olx: false,
    us: true,
  },
  {
    title: "Price Trends",
    desc: "Track how prices change over time. OLX shows current price only.",
    olx: false,
    us: true,
  },
  {
    title: "AI-Powered Search",
    desc: 'Describe what you want in plain English. OLX requires manual filter clicking.',
    olx: false,
    us: true,
  },
  {
    title: "Offline Search",
    desc: "Sync listings, search without internet. OLX needs connectivity.",
    olx: false,
    us: true,
  },
  {
    title: "Seller Intelligence",
    desc: "Spot dealers masquerading as individuals. OLX shows \"dealer\" badge but nothing deeper.",
    olx: false,
    us: true,
  },
  {
    title: "Works with Your AI",
    desc: "Connect to Claude, ChatGPT, or any AI agent via MCP. OLX has no AI integration.",
    olx: false,
    us: true,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0e0f0c] pt-20 sm:pt-28 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(159,232,112,0.1)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
              About
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[0.85] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
              Why OLX Car Finder <span className="text-[#9fe870]">Exists</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#454745] dark:text-[#868685] max-w-3xl leading-relaxed">
              OLX India has 200,000+ used cars listed at any time. Finding the right one means scrolling through hundreds of listings, manually comparing prices, and guessing if you&apos;re getting a good deal. We built OLX Car Finder to solve this — a CLI that searches, scores, and ranks every listing so you find the best car in seconds, not hours.
            </p>
          </div>
        </div>
      </section>

      {/* Why We're Better */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4 text-center">
            What Makes Us Better Than <span className="text-[#9fe870]">OLX&apos;s Own App</span>
          </h2>
          <p className="text-lg text-[#454745] dark:text-[#868685] text-center mb-12 max-w-2xl mx-auto">
            OLX shows listings. We help you make decisions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {advantages.map((a, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#0e0f0c] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[#9fe870] transition-colors group"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#9fe870] text-[#163300] flex items-center justify-center mb-4 text-sm font-black group-hover:scale-105 transition-transform">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">{a.title}</h3>
                <p className="text-sm text-[#454745] dark:text-[#868685] leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-12 bg-white dark:bg-[#0e0f0c] rounded-[30px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
                  <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Feature</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#454745] dark:text-[#868685]">OLX App</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#9fe870]">OLX Car Finder</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Search listings", olx: true, us: true },
                  { feature: "Filter by make/model/price", olx: true, us: true },
                  { feature: "Scoring engine (0-100)", olx: false, us: true },
                  { feature: "Best pick recommendations", olx: false, us: true },
                  { feature: "Deal detection", olx: false, us: true },
                  { feature: "Price trends over time", olx: false, us: true },
                  { feature: "AI-powered natural language search", olx: false, us: true },
                  { feature: "Offline search", olx: false, us: true },
                  { feature: "Seller intelligence / dealer detection", olx: false, us: true },
                  { feature: "MCP / AI agent integration", olx: false, us: true },
                  { feature: "Price alerts", olx: false, us: true },
                  { feature: "CLI / terminal usage", olx: false, us: true },
                  { feature: "Export to JSON / CSV / Excel", olx: false, us: true },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-[rgba(14,15,12,0.04)] dark:border-[rgba(232,235,230,0.04)] last:border-0">
                    <td className="px-6 py-3.5 text-sm font-medium text-[#0e0f0c] dark:text-[#e8ebe6]">{row.feature}</td>
                    <td className="px-6 py-3.5 text-center">
                      {row.olx ? (
                        <span className="text-[#868685]">✓</span>
                      ) : (
                        <span className="text-[#d03238]">✗</span>
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      {row.us ? (
                        <span className="text-[#9fe870] font-bold">✓</span>
                      ) : (
                        <span className="text-[#d03238]">✗</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white dark:bg-[#0e0f0c] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
            The Team
          </h2>
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-8 sm:p-12 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <div className="text-6xl mb-6">🚗</div>
            <p className="text-xl sm:text-2xl font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
              Built by car enthusiasts who got tired of bad deals.
            </p>
            <p className="text-[#454745] dark:text-[#868685] leading-relaxed max-w-xl mx-auto">
              We&apos;re developers, data nerds, and used car hunters who spent way too much time scrolling through OLX listings. So we built the tool we wished existed — and made it free for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0e0f0c] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { num: "200K+", label: "Cars indexed daily" },
              { num: "13", label: "CLI commands" },
              { num: "0-100", label: "Scoring range" },
              { num: "$0", label: "To get started" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl sm:text-5xl font-black text-[#9fe870] mb-2">{stat.num}</div>
                <p className="text-sm text-[#868685]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
            Ready to find your next car?
          </h2>
          <p className="text-lg text-[#454745] dark:text-[#868685] mb-10 max-w-xl mx-auto">
            Install in seconds. Search thousands of listings. Score every deal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/docs/install"
              className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              Install Now
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center bg-[rgba(22,51,0,0.08)] dark:bg-[rgba(159,232,112,0.08)] text-[#0e0f0c] dark:text-[#e8ebe6] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
