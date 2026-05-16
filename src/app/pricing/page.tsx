import Link from "next/link";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "Everything you need to find your next car.",
    features: [
      "Unlimited car searches",
      "All 13 CLI commands",
      "MCP server for personal AI use",
      "Basic scoring engine (0-100)",
      "Community support (GitHub)",
      "Offline search & sync",
      "JSON / CSV / table output",
    ],
    cta: "Get Started Free",
    ctaHref: "/docs/install",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    desc: "For serious car hunters who want every advantage.",
    features: [
      "Everything in Free",
      "Web dashboard with saved searches",
      "Price alerts via email / SMS / WhatsApp",
      "Advanced analytics & price predictions",
      "Priority API access (no rate limits)",
      "Export to Excel / PDF reports",
      "Multi-city comparison",
      "Dealer detection with trust scores",
      "Early access to new features",
    ],
    cta: "Start Pro Trial",
    ctaHref: "/docs/install",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For businesses that need scale, reliability, and support.",
    features: [
      "Everything in Pro",
      "REST API access (rate-limited)",
      "Webhook integrations",
      "White-label embedding",
      "Bulk data access & export",
      "Custom scoring models",
      "Dedicated support engineer",
      "SLA guarantee (99.9% uptime)",
      "Custom integrations & onboarding",
    ],
    cta: "Contact Sales",
    ctaHref: "/about",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is the Free tier really free forever?",
    a: "Yes. The CLI, MCP server, and all 13 commands are free forever. No credit card required, no trial limits. The Free tier covers everything a single user needs to find the best car deals on OLX India.",
  },
  {
    q: "What's included in Pro that isn't in Free?",
    a: "Pro adds a web dashboard with saved searches, price alerts (email, SMS, WhatsApp), advanced analytics with price predictions, priority API access without rate limits, Excel/PDF exports, multi-city comparison, and dealer trust scoring.",
  },
  {
    q: "Do I need an API key for the CLI?",
    a: "No. The CLI uses OLX India's publicly accessible search API. No signup, no API key, no auth needed. Just install and search. API keys are only needed for the Pro/Enterprise web API tier.",
  },
  {
    q: "How does the scoring engine work?",
    a: "Every listing gets a 0-100 score based on price fairness (compared to market average), vehicle age, kilometer wear, number of previous owners, and trust signals (dealer vs individual, listing quality). The Pro tier adds advanced predictions.",
  },
  {
    q: "Can I use the MCP server with any AI?",
    a: "Yes. The MCP server works with any MCP-compatible AI agent: Claude Code, Cursor, Windsurf, VS Code Copilot, and any future MCP client. One config file connects everything.",
  },
  {
    q: "What's the Enterprise SLA?",
    a: "Enterprise tier includes a 99.9% uptime SLA, dedicated support engineer, custom scoring models, webhook integrations, and white-label embedding. Contact us for custom terms.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0e0f0c] pt-20 sm:pt-28 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(159,232,112,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
            Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[0.85] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
            Free to use. <span className="text-[#9fe870]">Pro</span> features from $9/mo.
          </h1>
          <p className="text-lg sm:text-xl text-[#454745] dark:text-[#868685] max-w-2xl mx-auto mb-4 leading-relaxed">
            Start for free. Upgrade when you need more power. No credit card required.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-[30px] p-6 sm:p-8 border transition-all ${
                  tier.highlight
                    ? "bg-[#0e0f0c] dark:bg-[#0e0f0c] border-[#9fe870] shadow-[0_0_60px_rgba(159,232,112,0.1)]"
                    : "bg-white dark:bg-[#1a1b18] border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[#9fe870]"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#9fe870] text-[#163300] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-1 ${tier.highlight ? "text-[#9fe870]" : "text-[#0e0f0c] dark:text-[#e8ebe6]"}`}>
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className={`text-5xl font-black ${tier.highlight ? "text-[#e8ebe6]" : "text-[#0e0f0c] dark:text-[#e8ebe6]"}`}>
                      {tier.price}
                    </span>
                    <span className={`text-sm ${tier.highlight ? "text-[#868685]" : "text-[#454745] dark:text-[#868685]"}`}>
                      {tier.period}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed ${tier.highlight ? "text-[#868685]" : "text-[#454745] dark:text-[#868685]"}`}>
                    {tier.desc}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className={`w-5 h-5 shrink-0 mt-0.5 ${tier.highlight ? "text-[#9fe870]" : "text-[#163300] dark:text-[#9fe870]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${tier.highlight ? "text-[#e8ebe6]" : "text-[#454745] dark:text-[#868685]"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.ctaHref}
                  className={`block text-center font-semibold text-sm px-6 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform ${
                    tier.highlight
                      ? "bg-[#9fe870] text-[#163300]"
                      : "bg-[rgba(22,51,0,0.08)] dark:bg-[rgba(159,232,112,0.08)] text-[#0e0f0c] dark:text-[#e8ebe6]"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-white dark:bg-[#0e0f0c] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-10 text-center">
            Compare Plans
          </h2>
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
                  <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Feature</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Free</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#9fe870]">Pro</th>
                  <th className="text-center px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Car searches", free: "Unlimited", pro: "Unlimited", enterprise: "Unlimited" },
                  { feature: "CLI commands", free: "All 13", pro: "All 13", enterprise: "All 13" },
                  { feature: "MCP server", free: "✓", pro: "✓", enterprise: "✓" },
                  { feature: "Scoring engine", free: "Basic", pro: "Advanced + predictions", enterprise: "Custom models" },
                  { feature: "Web dashboard", free: "—", pro: "✓", enterprise: "✓" },
                  { feature: "Saved searches", free: "—", pro: "✓", enterprise: "✓" },
                  { feature: "Price alerts", free: "—", pro: "Email / SMS / WhatsApp", enterprise: "Custom channels" },
                  { feature: "API rate limit", free: "100/hr", pro: "Unlimited", enterprise: "SLA guaranteed" },
                  { feature: "Export formats", free: "JSON, CSV, Table", pro: "+ Excel, PDF", enterprise: "+ Custom" },
                  { feature: "Multi-city comparison", free: "—", pro: "✓", enterprise: "✓" },
                  { feature: "Dealer detection", free: "—", pro: "✓ + trust scores", enterprise: "Custom signals" },
                  { feature: "REST API", free: "—", pro: "—", enterprise: "✓" },
                  { feature: "Webhooks", free: "—", pro: "—", enterprise: "✓" },
                  { feature: "White-label", free: "—", pro: "—", enterprise: "✓" },
                  { feature: "Support", free: "Community", pro: "Priority email", enterprise: "Dedicated engineer" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-[rgba(14,15,12,0.04)] dark:border-[rgba(232,235,230,0.04)] last:border-0">
                    <td className="px-6 py-3.5 text-sm font-medium text-[#0e0f0c] dark:text-[#e8ebe6]">{row.feature}</td>
                    <td className="px-6 py-3.5 text-sm text-center text-[#454745] dark:text-[#868685]">{row.free}</td>
                    <td className="px-6 py-3.5 text-sm text-center text-[#0e0f0c] dark:text-[#9fe870] font-semibold">{row.pro}</td>
                    <td className="px-6 py-3.5 text-sm text-center text-[#454745] dark:text-[#868685]">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f8f9f6] dark:bg-[#1a1b18] py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-10 text-center">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#0e0f0c] rounded-[20px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]"
              >
                <h3 className="text-base font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">{faq.q}</h3>
                <p className="text-sm text-[#454745] dark:text-[#868685] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0e0f0c] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#e8ebe6] mb-4">
            Start finding better deals <span className="text-[#9fe870]">today</span>
          </h2>
          <p className="text-lg text-[#868685] mb-10 max-w-xl mx-auto">
            No credit card required. Install in seconds. Search thousands of listings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/docs/install"
              className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              Get Started Free
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center bg-[rgba(159,232,112,0.1)] text-[#e8ebe6] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
