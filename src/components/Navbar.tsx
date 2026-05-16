"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import { useMounted } from "@/hooks/useMounted";

export function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mounted = useMounted();

  // Read initial theme from localStorage on mount
  if (mounted && typeof window !== "undefined") {
    const stored = localStorage.getItem("theme");
    const isDark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (dark !== isDark) {
      setDark(isDark);
    }
  }

  const toggleTheme = useCallback(() => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#0e0f0c]/80 backdrop-blur-md border-b border-[rgba(14,15,12,0.08)] dark:border-[rgba(232,235,230,0.08)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6]">
            olx<span className="text-[#9fe870]">-pp</span>-cli
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            href="/chat"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            AI Chat
          </Link>
          <Link
            href="/search"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            Search
          </Link>
          <Link
            href="/docs/ai-integration"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            AI Integration
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            About
          </Link>
          <Link
            href="/docs/install"
            className="text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6] transition-colors"
          >
            Install
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? (
              <svg className="w-5 h-5 text-[#9fe870]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-[#0e0f0c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <Link
            href="/docs/quickstart"
            className="bg-[#9fe870] text-[#163300] font-semibold text-sm px-5 py-2 rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? (
              <svg className="w-5 h-5 text-[#9fe870]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-[#0e0f0c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5 text-[#0e0f0c] dark:text-[#e8ebe6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[rgba(14,15,12,0.08)] dark:border-[rgba(232,235,230,0.08)] bg-white dark:bg-[#0e0f0c] px-4 py-4 space-y-3">
          <Link
            href="/chat"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            AI Chat
          </Link>
          <Link
            href="/search"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            Search
          </Link>
          <Link
            href="/docs/ai-integration"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            AI Integration
          </Link>
          <Link
            href="/pricing"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/docs/install"
            className="block text-sm font-semibold text-[#454745] dark:text-[#868685] hover:text-[#0e0f0c] dark:hover:text-[#e8ebe6]"
            onClick={() => setMenuOpen(false)}
          >
            Install
          </Link>
          <Link
            href="/docs/quickstart"
            className="inline-block bg-[#9fe870] text-[#163300] font-semibold text-sm px-5 py-2 rounded-full hover:scale-105 active:scale-95 transition-transform"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
