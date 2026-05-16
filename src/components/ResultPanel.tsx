"use client";

import { useState } from "react";
import { CarCard } from "./CarCard";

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

interface ResultPanelProps {
  results: CarListing[];
  deals: CarListing[];
  parsed: ParsedFilters;
  onScore?: (adId: string) => void;
}

function formatFilterValue(key: string, value: unknown): string {
  if (value === undefined || value === null) return "";
  if (key === "maxPrice" && typeof value === "number") {
    return `Under ₹${(value / 100000).toFixed(0)}L`;
  }
  if (key === "minPrice" && typeof value === "number") {
    return `Above ₹${(value / 100000).toFixed(0)}L`;
  }
  if (key === "owners" && typeof value === "number") {
    return `${value} Owner${value > 1 ? "s" : ""}`;
  }
  return String(value);
}

const FILTER_DISPLAY_NAMES: Record<string, string> = {
  make: "Make",
  model: "Model",
  fuel: "Fuel",
  city: "City",
  maxPrice: "Max Price",
  minPrice: "Min Price",
  year: "Year",
  owners: "Owners",
  transmission: "Transmission",
};

type SortKey = "price" | "score" | "year";

export function ResultPanel({ results, deals, parsed, onScore }: ResultPanelProps) {
  const [sortBy, setSortBy] = useState<SortKey>("score");

  // Build filter pills from parsed data
  const filterPills: { label: string; value: string }[] = [];
  for (const [key, value] of Object.entries(parsed)) {
    if (value === undefined || value === null || value === "") continue;
    const displayValue = formatFilterValue(key, value);
    if (displayValue) {
      filterPills.push({
        label: FILTER_DISPLAY_NAMES[key] || key,
        value: displayValue,
      });
    }
  }

  // Sort results
  const sortedResults = [...results].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return (a.price ?? Infinity) - (b.price ?? Infinity);
      case "year":
        return (b.year ?? 0) - (a.year ?? 0);
      case "score":
      default:
        return (b.score ?? 0) - (a.score ?? 0);
    }
  });

  const totalCars = results.length;

  return (
    <div className="w-full">
      {/* Summary and filters */}
      <div className="mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
          <p className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">
            Found <span className="text-[#9fe870]">{totalCars}</span> car{totalCars !== 1 ? "s" : ""} matching your search
          </p>

          {/* Sort options */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#868685]">Sort by:</span>
            {(["score", "price", "year"] as SortKey[]).map((key) => (
              <button
                key={key}
                onClick={() => setSortBy(key)}
                className={`px-3 py-1 rounded-full text-sm font-semibold transition-colors ${
                  sortBy === key
                    ? "bg-[#9fe870] text-[#163300]"
                    : "bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#868685] hover:bg-[#d0d4cc] dark:hover:bg-[#3a3b38]"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Filter pills */}
        {filterPills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filterPills.map((pill, i) => (
              <span
                key={i}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870]"
              >
                {pill.label}: {pill.value}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Results grid */}
      {sortedResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedResults.map((car, i) => (
            <CarCard
              key={car.id || `car-${i}`}
              car={car}
              onScore={onScore}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-[#868685] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-lg font-semibold text-[#454745] dark:text-[#868685]">No results found</p>
          <p className="text-sm text-[#868685] mt-1">Try adjusting your search terms</p>
        </div>
      )}

      {/* Deals section */}
      {deals.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">🔥</span>
            <h3 className="text-xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">
              Hot Deals
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {deals.slice(0, 6).map((car, i) => (
              <CarCard
                key={car.id || `deal-${i}`}
                car={car}
                onScore={onScore}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
