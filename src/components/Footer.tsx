import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0e0f0c] text-[#e8ebe6] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <span className="text-2xl font-black tracking-tight">
              olx<span className="text-[#9fe870]">-pp</span>-cli
            </span>
            <p className="mt-3 text-[#868685] text-sm max-w-md">
              A command-line tool that finds the best second-hand car deals from OLX India — with AI-powered scoring, price trends, and deal detection.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Documentation</h4>
            <div className="space-y-2">
              <Link href="/docs/quickstart" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Quick Start</Link>
              <Link href="/docs/install" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Installation</Link>
              <Link href="/docs/commands" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Commands</Link>
              <Link href="/docs/scoring" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Scoring Guide</Link>
              <Link href="/docs/ai-integration" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">AI Integration</Link>
              <Link href="/docs/deploy" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Deployment</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Resources</h4>
            <div className="space-y-2">
              <Link href="/features" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Features</Link>
              <Link href="/pricing" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">Pricing</Link>
              <Link href="/about" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">About</Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">GitHub</a>
              <a href="https://www.npmjs.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-[#868685] hover:text-[#9fe870] transition-colors">npm</a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#2a2b28] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#868685]">
            © {new Date().getFullYear()} olx-pp-cli. Not affiliated with OLX.
          </p>
          <p className="text-xs text-[#868685]">
            Built with ♥ for car hunters
          </p>
        </div>
      </div>
    </footer>
  );
}
