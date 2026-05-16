"use client";

import { useState } from "react";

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

interface CarCardProps {
  car: CarListing;
  onScore?: (adId: string) => void;
}

function formatPrice(price: number | undefined, priceText: string | undefined): string {
  if (priceText) return priceText;
  if (!price) return "Price on request";
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} Lakh`;
  }
  return `₹${price.toLocaleString("en-IN")}`;
}

function formatKm(km: number | undefined, kmText: string | undefined): string {
  if (kmText) return kmText;
  if (!km) return "N/A";
  if (km >= 1000) {
    return `${(km / 1000).toFixed(km % 1000 === 0 ? 0 : 1)}K km`;
  }
  return `${km} km`;
}

function getScoreColor(score: number | undefined): string {
  if (score === undefined || score === null) return "";
  if (score >= 80) return "bg-[#9fe870] text-[#163300]";
  if (score >= 60) return "bg-[#ffd11a] text-[#454745]";
  return "bg-[#d03238] text-white";
}

export function CarCard({ car, onScore }: CarCardProps) {
  const [scoring, setScoring] = useState(false);

  const handleScore = () => {
    if (car.id && onScore) {
      setScoring(true);
      onScore(car.id);
      // Reset after a delay in case parent doesn't update
      setTimeout(() => setScoring(false), 5000);
    }
  };

  const scoreColor = getScoreColor(car.score);

  return (
    <div className="bg-white dark:bg-[#1a1b18] rounded-[30px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-hidden hover:scale-[1.02] transition-transform duration-200 hover:shadow-lg group">
      {/* Image */}
      {car.imageUrl && (
        <div className="relative h-48 overflow-hidden bg-[#e8ebe6] dark:bg-[#2a2b28]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={car.imageUrl}
            alt={car.title || "Car listing"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {car.score !== undefined && car.score !== null && (
            <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-bold ${scoreColor}`}>
              {car.score}/100
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6] leading-tight line-clamp-2">
            {car.title || "Car Listing"}
          </h3>
          {!car.imageUrl && car.score !== undefined && car.score !== null && (
            <div className={`flex-shrink-0 px-3 py-1 rounded-full text-sm font-bold ${scoreColor}`}>
              {car.score}/100
            </div>
          )}
        </div>

        {/* Price */}
        <p className="text-2xl font-black text-[#0e0f0c] dark:text-[#9fe870] mb-3">
          {formatPrice(car.price, car.priceText)}
        </p>

        {/* Details grid */}
        <div className="flex flex-wrap gap-2 mb-4">
          {car.year && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#e8ebe6]">
              📅 {car.year}
            </span>
          )}
          {car.fuel && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#e8ebe6]">
              ⛽ {car.fuel}
            </span>
          )}
          {(car.km || car.kmText) && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#e8ebe6]">
              🛣️ {formatKm(car.km, car.kmText)}
            </span>
          )}
          {car.transmission && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#e8ebe6]">
              ⚙️ {car.transmission}
            </span>
          )}
          {(car.owners || car.ownerText) && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#454745] dark:text-[#e8ebe6]">
              👤 {car.ownerText || `${car.owners}${car.owners === 1 ? "st" : car.owners === 2 ? "nd" : car.owners === 3 ? "rd" : "th"} Owner`}
            </span>
          )}
        </div>

        {/* Location */}
        {(car.location || car.city) && (
          <p className="text-sm text-[#868685] mb-4 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {car.location || car.city}
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {car.url && (
            <a
              href={car.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center bg-[#9fe870] text-[#163300] font-semibold text-sm px-4 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              View on OLX
              <svg className="ml-1.5 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
          {car.id && onScore && (
            <button
              onClick={handleScore}
              disabled={scoring}
              className="inline-flex items-center justify-center bg-[#e8ebe6] dark:bg-[#2a2b28] text-[#0e0f0c] dark:text-[#e8ebe6] font-semibold text-sm px-4 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform disabled:opacity-50"
            >
              {scoring ? (
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Score this car"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
