import Link from "next/link";

export function DocsSidebar() {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <nav className="sticky top-24 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#868685] dark:text-[#454745] mb-3">
          Documentation
        </p>
        <Link
          href="/docs/quickstart"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          Quick Start
        </Link>
        <Link
          href="/docs/install"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          Installation
        </Link>
        <Link
          href="/docs/commands"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          Commands Reference
        </Link>
        <Link
          href="/docs/scoring"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          Scoring Guide
        </Link>
        <Link
          href="/docs/ai-integration"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          AI Integration
        </Link>
        <Link
          href="/docs/deploy"
          className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
        >
          Deployment
        </Link>
        <div className="pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#868685] dark:text-[#454745] mb-3">
            Explore
          </p>
          <Link
            href="/features"
            className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
          >
            Features
          </Link>
          <Link
            href="/pricing"
            className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="block px-3 py-2 text-sm font-semibold rounded-xl text-[#0e0f0c] dark:text-[#e8ebe6] hover:bg-[#e8ebe6] dark:hover:bg-[#2a2b28] transition-colors"
          >
            About
          </Link>
        </div>
      </nav>
    </aside>
  );
}
