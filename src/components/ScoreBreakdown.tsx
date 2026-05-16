"use client";

interface ScoreBreakdownProps {
  score: number | null;
  breakdown: {
    priceFairness?: number;
    age?: number;
    kmWear?: number;
    owners?: number;
    trust?: number;
    [key: string]: unknown;
  };
}

interface BarProps {
  label: string;
  value: number | undefined;
}

function ScoreBar({ label, value }: BarProps) {
  if (value === undefined || value === null) return null;

  const clampedValue = Math.max(0, Math.min(100, value));
  let barColor: string;
  if (clampedValue >= 80) barColor = "bg-[#9fe870]";
  else if (clampedValue >= 60) barColor = "bg-[#ffd11a]";
  else barColor = "bg-[#d03238]";

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-[#454745] dark:text-[#868685] w-28 flex-shrink-0">
        {label}
      </span>
      <div className="flex-1 h-3 bg-[#e8ebe6] dark:bg-[#2a2b28] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${barColor}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      <span className="text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6] w-10 text-right">
        {Math.round(clampedValue)}
      </span>
    </div>
  );
}

export function ScoreBreakdown({ score, breakdown }: ScoreBreakdownProps) {
  if (score === null || score === undefined) {
    return (
      <div className="bg-[#e8ebe6] dark:bg-[#1a1b18] rounded-[20px] p-5 text-center">
        <p className="text-sm text-[#868685]">Score not available</p>
      </div>
    );
  }

  const clampedScore = Math.max(0, Math.min(100, score));
  let scoreBg: string;
  let scoreText: string;
  if (clampedScore >= 80) {
    scoreBg = "bg-[#9fe870]";
    scoreText = "text-[#163300]";
  } else if (clampedScore >= 60) {
    scoreBg = "bg-[#ffd11a]";
    scoreText = "text-[#454745]";
  } else {
    scoreBg = "bg-[#d03238]";
    scoreText = "text-white";
  }

  const bars = [
    { label: "Price Fairness", value: breakdown.priceFairness },
    { label: "Age", value: breakdown.age },
    { label: "KM Wear", value: breakdown.kmWear },
    { label: "Owners", value: breakdown.owners },
    { label: "Trust", value: breakdown.trust },
  ];

  return (
    <div className="bg-[#e8ebe6] dark:bg-[#1a1b18] rounded-[20px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
      <div className="flex items-center gap-4 mb-5">
        <div className={`w-16 h-16 rounded-full ${scoreBg} ${scoreText} flex items-center justify-center`}>
          <span className="text-2xl font-black">{Math.round(clampedScore)}</span>
        </div>
        <div>
          <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">
            Overall Score
          </h4>
          <p className="text-sm text-[#868685]">
            {clampedScore >= 80
              ? "Excellent deal! This car scores well across all factors."
              : clampedScore >= 60
              ? "Fair deal. Some factors could be better."
              : "Below average. Consider carefully before buying."}
          </p>
        </div>
      </div>
      <div className="space-y-3">
        {bars.map((bar) => (
          <ScoreBar key={bar.label} label={bar.label} value={bar.value} />
        ))}
      </div>
    </div>
  );
}
