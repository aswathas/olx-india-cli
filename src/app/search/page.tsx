"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChatInput } from "@/components/ChatInput";
import { ResultPanel } from "@/components/ResultPanel";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";

interface CarListing {
  id?: string;
  title?: string;
  price?: number;
  priceText?: string;
  location?: string;
  city?: string;
  year?: number;
  fuel?: string;
  transmission?: string;
  km?: number;
  kmText?: string;
  owners?: number;
  ownerText?: string;
  url?: string;
  imageUrl?: string;
  score?: number;
  [key: string]: unknown;
}

interface ParsedFilters {
  make?: string;
  model?: string;
  fuel?: string;
  city?: string;
  maxPrice?: number;
  minPrice?: number;
  year?: number;
  owners?: number;
  transmission?: string;
  [key: string]: unknown;
}

interface ScoreData {
  score: number | null;
  breakdown: {
    priceFairness?: number;
    age?: number;
    kmWear?: number;
    owners?: number;
    trust?: number;
    [key: string]: unknown;
  };
  adId: string;
  error?: string;
}

interface SearchResult {
  results: CarListing[];
  deals: CarListing[];
  parsed: ParsedFilters;
  error?: string;
}

type ChatMessage =
  | { type: "user"; text: string }
  | { type: "results"; data: SearchResult }
  | { type: "score"; data: ScoreData }
  | { type: "error"; text: string };

const EXAMPLE_QUERIES = [
  "Maruti Swift diesel under 5 lakh in Bangalore single owner",
  "automatic SUV under 10 lakh in Mumbai",
  "Hyundai Creta 2020 or newer in Delhi",
  "best deals on Honda cars in Chennai",
];

export default function SearchPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    // Use requestAnimationFrame to ensure DOM has updated
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSearch = async (query: string) => {
    // Add user message
    setMessages((prev) => [...prev, { type: "user", text: query }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data: SearchResult = await response.json();

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            type: "error",
            text: data.error || "Something went wrong. Please try again.",
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { type: "results", data }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          text: "Network error. Please check your connection and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleScore = async (adId: string) => {
    setMessages((prev) => [
      ...prev,
      { type: "user", text: `Score car ${adId}` },
    ]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adId }),
      });

      const data: ScoreData = await response.json();

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            type: "error",
            text: data.error || "Failed to score this listing.",
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { type: "score", data }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          text: "Failed to score listing. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    setMessages([]);
  };

  const handleExampleClick = (query: string) => {
    handleSearch(query);
  };

  const hasMessages = messages.length > 0;

  return (
    <>
      <div ref={topRef} className="flex flex-col min-h-[calc(100vh-8rem)]">
        {/* Hero / Header area — shown when no messages */}
        {!hasMessages && (
          <div className="flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-6">
            <div className="text-center mb-10">
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
                Conversational Search
              </div>
              <h1 className="text-4xl sm:text-6xl font-black leading-[0.85] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
                Find Your
                <br />
                Perfect <span className="text-[#9fe870]">Car</span>
              </h1>
              <p className="text-lg text-[#454745] dark:text-[#868685] max-w-md mx-auto">
                Describe what you want in plain English and we&apos;ll find the best matches on OLX India.
              </p>
            </div>

            {/* Example queries */}
            <div className="w-full max-w-2xl">
              <p className="text-sm font-semibold text-[#868685] mb-3 text-center">
                Try an example:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXAMPLE_QUERIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleExampleClick(q)}
                    disabled={isLoading}
                    className="text-left px-4 py-3 rounded-[20px] bg-[#e8ebe6] dark:bg-[#1a1b18] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] text-sm text-[#454745] dark:text-[#868685] hover:border-[#9fe870] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors disabled:opacity-50"
                  >
                    &ldquo;{q}&rdquo;
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chat messages area */}
        {hasMessages && (
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-6 space-y-6"
          >
            {/* New search button */}
            <div className="flex justify-center mb-2">
              <button
                onClick={handleNewSearch}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#868685] text-sm font-semibold hover:bg-[#d0d4cc] dark:hover:bg-[#3a3b38] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Search
              </button>
            </div>

            {messages.map((msg, i) => {
              if (msg.type === "user") {
                return (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-lg bg-[#9fe870] text-[#163300] px-5 py-3 rounded-[20px] rounded-br-sm font-semibold text-sm">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              if (msg.type === "error") {
                return (
                  <div key={i} className="flex justify-start">
                    <div className="max-w-lg bg-[#d03238]/10 border border-[#d03238]/20 text-[#d03238] px-5 py-3 rounded-[20px] rounded-bl-sm text-sm">
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{msg.text}</span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (msg.type === "results") {
                return (
                  <div key={i} className="flex justify-start w-full">
                    <div className="w-full max-w-6xl">
                      <ResultPanel
                        results={msg.data.results}
                        deals={msg.data.deals}
                        parsed={msg.data.parsed}
                        onScore={handleScore}
                      />
                    </div>
                  </div>
                );
              }

              if (msg.type === "score") {
                return (
                  <div key={i} className="flex justify-start">
                    <div className="max-w-md w-full">
                      <ScoreBreakdown
                        score={msg.data.score}
                        breakdown={msg.data.breakdown}
                      />
                    </div>
                  </div>
                );
              }

              return null;
            })}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#e8ebe6] dark:bg-[#1a1b18] px-5 py-4 rounded-[20px] rounded-bl-sm border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 animate-spin text-[#9fe870]" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-sm font-medium text-[#454745] dark:text-[#868685]">
                      Searching OLX India...
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sticky chat input at bottom */}
        <div className="sticky bottom-0 bg-white/80 dark:bg-[#0e0f0c]/80 backdrop-blur-md border-t border-[rgba(14,15,12,0.08)] dark:border-[rgba(232,235,230,0.08)] px-4 py-4">
          <ChatInput onSend={handleSearch} isLoading={isLoading} />
        </div>
      </div>
    </>
  );
}
