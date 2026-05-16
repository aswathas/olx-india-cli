import { CodeBlock } from "@/components/CodeBlock";

const scoreFactors = [
  {
    name: "Price Fairness",
    weight: 40,
    color: "#9fe870",
    desc: "Compares the listing price against the market average for the same make, model, year, and city. Prices significantly below average score higher. Considers regional price variations.",
    details: [
      "Pulls market data from recent listings in the same city",
      "Adjusts for year and km driven",
      "Penalizes overpriced listings heavily (capped at 0 for 30%+ above market)",
      "Bonus points for listings 10%+ below market",
    ],
  },
  {
    name: "Age",
    weight: 20,
    color: "#e2f6d5",
    desc: "Evaluates the car's age relative to its segment. Newer cars score higher, but the scoring accounts for the typical age range of each car segment.",
    details: [
      "Base year compared to current year",
      "Adjusts for segment (hatchbacks expected to be newer than luxury sedans)",
      "Penalty plateaus after 8 years (no double-counting)",
      "Vintage/classic cars get special handling",
    ],
  },
  {
    name: "KM Wear",
    weight: 20,
    color: "#9fe870",
    desc: "Assesses how the car's kilometers driven compares to expected wear for its age. A 3-year-old car with 80,000 km scores lower than one with 30,000 km.",
    details: [
      "Expected km = age × 12,000 (Indian average)",
      "Scores based on deviation from expected",
      "High km cars (>15,000/year) get reduced scores",
      "Very low km cars get a bonus (possible garage queen)",
    ],
  },
  {
    name: "Owners",
    weight: 10,
    color: "#e2f6d5",
    desc: "Fewer owners generally indicates better care and lower risk. First-owner cars get the highest score; score decreases with each additional owner.",
    details: [
      "1st owner: 10/10",
      "2nd owner: 7/10",
      "3rd owner: 4/10",
      "4th+ owner: 2/10",
    ],
  },
  {
    name: "Trust Signals",
    weight: 10,
    color: "#9fe870",
    desc: "Evaluates seller credibility and listing quality based on verified phone, Aadhaar verification, seller ratings, listing completeness, and presence of service history.",
    details: [
      "Verified phone number",
      "Aadhaar KYC verification",
      "Seller rating and review count",
      "Listing completeness (photos, description, features)",
      "Service history availability",
    ],
  },
];

const exampleBreakdown = {
  car: "2020 Maruti Swift VDI",
  price: "₹4,20,000",
  km: "45,000 km",
  city: "Bangalore",
  fuel: "Diesel",
  owners: "1st Owner",
  overall: 82,
  factors: [
    { name: "Price Fairness", weight: 40, score: 35, max: 40, note: "8% below market" },
    { name: "Age", weight: 20, score: 16, max: 20, note: "4 years, good for segment" },
    { name: "KM Wear", weight: 20, score: 14, max: 20, note: "11,250 km/year — normal" },
    { name: "Owners", weight: 10, score: 9, max: 10, note: "Single owner" },
    { name: "Trust Signals", weight: 10, score: 8, max: 10, note: "Verified, good rating" },
  ],
};

export default function ScoringPage() {
  return (
    <div>
      <div className="mb-2 text-sm font-semibold text-[#9fe870] uppercase tracking-wider">
        Deep Dive
      </div>
      <h1 className="text-4xl sm:text-5xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
        Scoring Guide
      </h1>
      <p className="text-lg text-[#454745] dark:text-[#868685] mb-10 max-w-2xl">
        Every listing gets a score from 0 to 100. Here&apos;s exactly how the scoring engine works.
      </p>

      {/* Overview */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
          How Scoring Works
        </h2>
        <p className="text-[#454745] dark:text-[#868685] leading-relaxed mb-6 max-w-2xl">
          The scoring engine evaluates each listing across 5 weighted factors. The total score is the sum of all weighted sub-scores, producing a number from 0 to 100. Higher scores indicate better deals.
        </p>
        <div className="flex flex-wrap gap-3 mb-8">
          {scoreFactors.map((f, i) => (
            <div
              key={i}
              className="px-4 py-2 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] font-semibold text-sm"
            >
              {f.name}: {f.weight}%
            </div>
          ))}
        </div>
      </section>

      {/* Score Bands */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
          Score Bands
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { range: "90-100", label: "Excellent", color: "#9fe870", desc: "Exceptional deal. Act fast." },
            { range: "75-89", label: "Great", color: "#e2f6d5", desc: "Above average. Solid pick." },
            { range: "50-74", label: "Fair", labelColor: "#868685", desc: "Average deal. Negotiate." },
            { range: "0-49", label: "Poor", labelColor: "#d03238", desc: "Below average. Skip or lowball." },
          ].map((band, i) => (
            <div
              key={i}
              className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-6 border border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28]"
            >
              <div className="text-3xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-1">
                {band.range}
              </div>
              <div
                className="text-sm font-bold mb-2"
                style={{ color: band.labelColor || band.color }}
              >
                {band.label}
              </div>
              <p className="text-xs text-[#868685]">{band.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Factor Breakdown */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
          Factor Breakdown
        </h2>
        <div className="space-y-6">
          {scoreFactors.map((f, i) => (
            <div
              key={i}
              className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-6 sm:p-8 border border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28]"
            >
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <h3 className="text-xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">
                  {f.name}
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#9fe870] text-[#163300] text-sm font-bold">
                  {f.weight}%
                </span>
              </div>
              <p className="text-[#454745] dark:text-[#868685] mb-4 leading-relaxed">
                {f.desc}
              </p>
              <ul className="space-y-2">
                {f.details.map((d, di) => (
                  <li key={di} className="flex items-start gap-2 text-sm text-[#454745] dark:text-[#868685]">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] text-[#163300] dark:text-[#9fe870] text-[10px] font-bold flex items-center justify-center shrink-0">
                      •
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Example Scored Listing */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
          Example Scored Listing
        </h2>

        <div className="bg-white dark:bg-[#0e0f0c] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">
              {exampleBreakdown.car}
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#9fe870] text-[#163300] font-bold text-lg">
              {exampleBreakdown.overall}/100
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div>
              <div className="text-xs text-[#868685] mb-1">Price</div>
              <div className="font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">{exampleBreakdown.price}</div>
            </div>
            <div>
              <div className="text-xs text-[#868685] mb-1">KM Driven</div>
              <div className="font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">{exampleBreakdown.km}</div>
            </div>
            <div>
              <div className="text-xs text-[#868685] mb-1">City</div>
              <div className="font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">{exampleBreakdown.city}</div>
            </div>
            <div>
              <div className="text-xs text-[#868685] mb-1">Owners</div>
              <div className="font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">{exampleBreakdown.owners}</div>
            </div>
          </div>

          <div className="space-y-4">
            {exampleBreakdown.factors.map((f, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-[#0e0f0c] dark:text-[#e8ebe6]">
                    {f.name} ({f.weight}%)
                  </span>
                  <span className="text-sm text-[#868685]">
                    {f.score}/{f.max} — {f.note}
                  </span>
                </div>
                <div className="h-2 bg-[#e8ebe6] dark:bg-[#2a2b28] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#9fe870] rounded-full transition-all"
                    style={{ width: `${(f.score / f.max) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">
            Try it yourself
          </h3>
          <CodeBlock code={`olx-pp-cli cars score --id abc123 --verbose`} />
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">
          FAQ
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "How accurate are the scores?",
              a: "Scores are based on real market data from OLX India listings. They provide a strong relative comparison between listings but should be used alongside physical inspection and test drives.",
            },
            {
              q: "Why is Price Fairness weighted at 40%?",
              a: "Price is the most important factor when buying a used car. An overpriced car is a bad deal regardless of condition, while an underpriced car in fair condition can be a great opportunity.",
            },
            {
              q: "Can I customize the weights?",
              a: "Currently, the weights are fixed based on market research. Custom weights are planned for a future release.",
            },
            {
              q: "What if a listing is missing data?",
              a: "Missing fields are handled gracefully. If data like owner count or service history is unavailable, those sub-scores default to neutral (50% of max).",
            },
          ].map((faq, i) => (
            <div
              key={i}
              className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[16px] p-6 border border-[rgba(14,15,12,0.06)] dark:border-[#2a2b28]"
            >
              <h3 className="font-semibold text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">
                {faq.q}
              </h3>
              <p className="text-sm text-[#454745] dark:text-[#868685] leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
