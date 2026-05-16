"use client";

import { useState, useCallback } from "react";

type KeyStatus = "untested" | "testing" | "valid" | "invalid";

interface ApiKeyInputProps {
  provider: string;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export function ApiKeyInput({ provider, apiKey, onApiKeyChange }: ApiKeyInputProps) {
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState<KeyStatus>(
    apiKey ? "untested" : "untested"
  );

  const testConnection = useCallback(async () => {
    if (!apiKey.trim()) return;
    setStatus("testing");

    try {
      const res = await fetch("/api/providers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, apiKey: apiKey.trim() }),
      });

      const data = await res.json();
      setStatus(data.valid ? "valid" : "invalid");
    } catch {
      setStatus("invalid");
    }
  }, [provider, apiKey]);

  const statusConfig: Record<KeyStatus, { color: string; text: string; icon: React.ReactNode }> = {
    untested: {
      color: "text-[#868685]",
      text: "Not tested",
      icon: null,
    },
    testing: {
      color: "text-[#9fe870]",
      text: "Testing…",
      icon: (
        <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ),
    },
    valid: {
      color: "text-[#9fe870]",
      text: "Connected",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
    invalid: {
      color: "text-[#d03238]",
      text: "Invalid key",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
    },
  };

  const currentStatus = statusConfig[status];

  const placeholderMap: Record<string, string> = {
    deepseek: "sk-...",
    openai: "sk-...",
    claude: "sk-ant-...",
    gemini: "AIza...",
  };

  return (
    <div className="space-y-2">
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <input
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => {
              onApiKeyChange(e.target.value);
              if (status !== "untested") setStatus("untested");
            }}
            placeholder={placeholderMap[provider] || "Enter API key…"}
            className="w-full px-4 py-2.5 pr-10 rounded-full border border-[rgba(14,15,12,0.12)] dark:border-[#2a2b28] bg-white dark:bg-[#1a1b18] text-[#0e0f0c] dark:text-[#e8ebe6] text-sm placeholder:text-[#868685] focus:outline-none focus:ring-2 focus:ring-[#9fe870]/50 focus:border-[#9fe870] transition-all"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#868685] hover:text-[#454745] dark:hover:text-[#e8ebe6] transition-colors"
          >
            {showKey ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
        <button
          onClick={testConnection}
          disabled={!apiKey.trim() || status === "testing"}
          className="px-4 py-2.5 rounded-full bg-[#0e0f0c] dark:bg-[#2a2b28] text-white dark:text-[#e8ebe6] text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap"
        >
          {status === "testing" ? "Testing…" : "Test"}
        </button>
      </div>
      <div className={`flex items-center gap-1.5 text-xs ${currentStatus.color}`}>
        {currentStatus.icon}
        <span>{currentStatus.text}</span>
      </div>
    </div>
  );
}
