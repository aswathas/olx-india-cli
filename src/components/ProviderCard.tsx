"use client";

export interface Provider {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  pricing: string;
  recommended?: boolean;
}

export const PROVIDERS: Provider[] = [
  {
    id: "deepseek",
    name: "DeepSeek",
    icon: "🟢",
    color: "#9fe870",
    description: "Affordable, fast, great for car search",
    pricing: "Cheapest option",
    recommended: true,
  },
  {
    id: "openai",
    name: "OpenAI GPT-4o",
    icon: "🟣",
    color: "#a78bfa",
    description: "GPT-4o, most capable",
    pricing: "Premium pricing",
  },
  {
    id: "claude",
    name: "Claude",
    icon: "🟠",
    color: "#fb923c",
    description: "Anthropic Claude, balanced",
    pricing: "Mid-range pricing",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    icon: "🔵",
    color: "#60a5fa",
    description: "Google Gemini, fast responses",
    pricing: "Free tier available",
  },
];

interface ProviderCardProps {
  provider: Provider;
  selected: boolean;
  onClick: () => void;
}

export function ProviderCard({ provider, selected, onClick }: ProviderCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] bg-white dark:bg-[#1a1b18] ${
        selected
          ? "border-[#9fe870] shadow-[0_0_20px_rgba(159,232,112,0.15)]"
          : "border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] hover:border-[rgba(159,232,112,0.4)]"
      }`}
    >
      {provider.recommended && (
        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold">
          Recommended
        </span>
      )}
      <div className="flex items-start gap-3">
        <span className="text-2xl">{provider.icon}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-[#0e0f0c] dark:text-[#e8ebe6] text-sm">
            {provider.name}
          </h3>
          <p className="text-[#454745] dark:text-[#868685] text-xs mt-0.5">
            {provider.description}
          </p>
          <p className="text-[#868685] text-xs mt-1 font-medium">
            {provider.pricing}
          </p>
        </div>
      </div>
    </button>
  );
}
