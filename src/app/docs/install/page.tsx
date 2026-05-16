import Link from "next/link";

export default function InstallPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-12">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
          Installation
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Install in <span className="text-[#9fe870]">Seconds</span>
        </h1>
        <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl leading-relaxed">
          No API key required. No signup. Just install and search.
        </p>
      </div>

      {/* Option 1: NPX */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#9fe870] text-[#163300] text-xs font-bold uppercase tracking-wider">
              Fastest
            </span>
            <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6]">Option 1: NPX</h2>
          </div>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">No install needed. Run directly with npx.</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
              npx olx-india-cli cars search --make Maruti --city Bangalore
            </code>
          </pre>
        </div>
      </section>

      {/* Option 2: Global Install */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Option 2: Global Install</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">Install globally for the shortest commands.</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-3">
            <code className="text-sm text-[#9fe870] font-mono">
              npm install -g olx-india-cli
            </code>
          </pre>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
              olx-india-cli cars search --make Maruti --city Bangalore
            </code>
          </pre>
        </div>
      </section>

      {/* Option 3: Binary */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Option 3: Download Binary</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">
            Download the latest binary for your platform from GitHub Releases. No Node.js required.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#0e0f0c] dark:bg-[#2a2b28] text-[#e8ebe6] font-semibold text-sm px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              🍎 macOS (Apple Silicon)
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#0e0f0c] dark:bg-[#2a2b28] text-[#e8ebe6] font-semibold text-sm px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              🪟 Windows x64
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#0e0f0c] dark:bg-[#2a2b28] text-[#e8ebe6] font-semibold text-sm px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              🐧 Linux x64
            </a>
          </div>
        </div>
      </section>

      {/* Option 4: Build from Source */}
      <section className="mb-12">
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 sm:p-8 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
          <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-2">Option 4: Build from Source</h2>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-4">Requires Go 1.21+ installed.</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
{`git clone https://github.com/<user>/olx-cli.git
cd olx-cli
go build -o olx-pp-cli ./cmd/olx-pp-cli`}
            </code>
          </pre>
        </div>
      </section>

      {/* Verify Installation */}
      <section className="mb-12">
        <h2 className="text-2xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">Verify Installation</h2>
        <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-3">
          <code className="text-sm text-[#9fe870] font-mono">olx-india-cli doctor</code>
        </pre>
        <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
          <code className="text-sm text-[#9fe870] font-mono">olx-india-cli version</code>
        </pre>
      </section>

      {/* No API Key Required */}
      <section className="mb-12">
        <div className="bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.1)] rounded-[30px] p-6 sm:p-8 border border-[rgba(159,232,112,0.3)]">
          <div className="flex items-start gap-4">
            <span className="text-3xl">🎉</span>
            <div>
              <h3 className="text-xl font-black text-[#163300] dark:text-[#9fe870] mb-2">No API Key Required</h3>
              <p className="text-sm text-[#163300] dark:text-[#e8ebe6] leading-relaxed">
                OLX India&apos;s search API is publicly accessible. No signup, no API key, no auth needed. Just install and search.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          href="/docs/quickstart"
          className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
        >
          Read the Quick Start Guide
          <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </>
  );
}
