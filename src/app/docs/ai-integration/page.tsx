import Link from "next/link";

const mcpTools = [
  { name: "search_cars", desc: "Natural language car search — describe what you want in plain English" },
  { name: "get_best_cars", desc: "Top 5 picks with scores and auto-generated reasons" },
  { name: "get_deals", desc: "Find underpriced cars flagged >10% below market average" },
  { name: "score_car", desc: "Score any listing 0-100 on price fairness, age, KM, owners, and trust" },
  { name: "get_market_overview", desc: "Market summary — count, price distribution, breakdown by body and fuel" },
  { name: "compare_cars", desc: "Compare multiple listings side-by-side with optional scoring" },
  { name: "get_price_trends", desc: "Weekly price trends for any make and model" },
  { name: "get_seller_intel", desc: "All listings by the same seller — flags likely dealers" },
  { name: "watch_cars", desc: "Monitor for new listings matching your criteria" },
];

const cliCommands = [
  { cmd: "cars search", desc: "Search with 13+ filters", example: "olx-india-cli cars search --make Maruti --city Bangalore" },
  { cmd: "cars best", desc: "Top 5 best-value picks", example: "olx-india-cli cars best --city Delhi" },
  { cmd: "cars deals", desc: "Detect underpriced cars", example: "olx-india-cli cars deals --city Mumbai" },
  { cmd: "cars score", desc: "Score a specific listing 0-100", example: "olx-india-cli cars score <listing-id>" },
  { cmd: "cars compare", desc: "Compare multiple listings", example: "olx-india-cli cars compare <id1> <id2> <id3>" },
  { cmd: "cars market", desc: "Market summary & price distribution", example: "olx-india-cli cars market --city Bangalore" },
  { cmd: "cars trends", desc: "Weekly price trends", example: "olx-india-cli cars trends --make Maruti --model Swift" },
  { cmd: "cars seller", desc: "Seller intel & dealer detection", example: "olx-india-cli cars seller <listing-id>" },
  { cmd: "cars watch", desc: "Watch for new listings", example: "olx-india-cli cars watch --make Hyundai --city Pune" },
  { cmd: "cars ask", desc: "Natural language search", example: 'olx-india-cli cars ask "red Swift under 5 lakh in Delhi"' },
  { cmd: "cars show", desc: "Detailed listing info", example: "olx-india-cli cars show <listing-id>" },
  { cmd: "cars sync", desc: "Sync listings offline", example: "olx-india-cli cars sync --city Bangalore" },
  { cmd: "cars offline", desc: "Search synced data offline", example: 'olx-india-cli cars offline "Maruti Swift"' },
];

const outputFormats = [
  { flag: "--json", desc: "JSON output for piping and scripting" },
  { flag: "--csv", desc: "CSV for spreadsheets and data analysis" },
  { flag: "--select", desc: "Pick specific fields to display" },
  { flag: "--agent", desc: "Agent-friendly defaults (--json --compact --no-color)" },
  { flag: "--compact", desc: "Only key fields — minimal token usage" },
];

export default function AIIntegrationPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-12">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.15)] text-[#163300] dark:text-[#9fe870] text-sm font-semibold">
          AI Integration
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-4">
          Use OLX Car Finder
          <br />
          with Your <span className="text-[#9fe870]">AI</span>
        </h1>
        <p className="text-lg text-[#454745] dark:text-[#868685] max-w-2xl leading-relaxed">
          Connect to Claude, ChatGPT, Gemini, Cursor, or any MCP-compatible AI agent. Search, score, and find deals — all from your AI chat.
        </p>
      </div>

      {/* Section 1: MCP Server */}
      <section className="mb-20">
        <h2 className="text-3xl sm:text-4xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">
          Connect to Any AI Agent via MCP
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-10 max-w-2xl leading-relaxed">
          Our CLI ships with a built-in MCP (Model Context Protocol) server. Any MCP-compatible AI can use OLX Car Finder as a native tool.
        </p>

        {/* Quick Setup */}
        <h3 className="text-xl font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">Quick Setup</h3>
        <div className="space-y-6 mb-10">
          {/* Claude Desktop */}
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🟠</span>
              <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Claude Code (Claude Desktop)</h4>
            </div>
            <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Add to <code className="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1.5 py-0.5 rounded text-xs">~/.claude/claude_desktop_config.json</code></p>
            <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
              <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "mcpServers": {
    "olx-india": {
      "command": "npx",
      "args": ["olx-india-cli-mcp"]
    }
  }
}`}
              </code>
            </pre>
          </div>

          {/* Cursor IDE */}
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">💻</span>
              <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Cursor IDE</h4>
            </div>
            <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Add to <code className="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1.5 py-0.5 rounded text-xs">.cursor/mcp.json</code> in your project</p>
            <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
              <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "mcpServers": {
    "olx-india": {
      "command": "npx",
      "args": ["olx-india-cli-mcp"]
    }
  }
}`}
              </code>
            </pre>
          </div>

          {/* Windsurf */}
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🌊</span>
              <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Windsurf</h4>
            </div>
            <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Add to <code className="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1.5 py-0.5 rounded text-xs">~/.windsurf/mcp.json</code></p>
            <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
              <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "mcpServers": {
    "olx-india": {
      "command": "npx",
      "args": ["olx-india-cli-mcp"]
    }
  }
}`}
              </code>
            </pre>
          </div>

          {/* VS Code Copilot */}
          <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🟦</span>
              <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">VS Code (Copilot)</h4>
            </div>
            <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Add to VS Code <code className="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1.5 py-0.5 rounded text-xs">settings.json</code></p>
            <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
              <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "mcp.servers": {
    "olx-india": {
      "command": "npx",
      "args": ["olx-india-cli-mcp"]
    }
  }
}`}
              </code>
            </pre>
          </div>
        </div>

        {/* One-Command Install */}
        <div className="bg-[#0e0f0c] dark:bg-[#1a1b18] rounded-[30px] p-6 mb-10 border border-[#2a2b28]">
          <h3 className="text-lg font-bold text-[#e8ebe6] mb-4">One-Command Install</h3>
          <pre className="bg-[#1a1b18] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-2">
            <code className="text-sm text-[#9fe870] font-mono">
              npx olx-india-cli setup-claude    # Claude Code
            </code>
          </pre>
          <pre className="bg-[#1a1b18] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#9fe870] font-mono">
              npx olx-india-cli setup-cursor    # Cursor
            </code>
          </pre>
        </div>

        {/* MCP Tools Table */}
        <h3 className="text-xl font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">Available MCP Tools</h3>
        <p className="text-[#454745] dark:text-[#868685] mb-6">Once connected, your AI agent gets these tools:</p>
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
                <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">Tool</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-[#0e0f0c] dark:text-[#e8ebe6]">What it does</th>
              </tr>
            </thead>
            <tbody>
              {mcpTools.map((tool) => (
                <tr key={tool.name} className="border-b border-[rgba(14,15,12,0.04)] dark:border-[rgba(232,235,230,0.04)] last:border-0">
                  <td className="px-6 py-4">
                    <code className="text-sm font-semibold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2 py-1 rounded-lg">
                      {tool.name}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#454745] dark:text-[#868685]">{tool.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: CLI Usage */}
      <section className="mb-20">
        <h2 className="text-3xl sm:text-4xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">
          Direct CLI Usage
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-10 max-w-2xl leading-relaxed">
          Use all 13 commands directly from your terminal. Pipe output, script automations, or build your own tools on top.
        </p>

        <div className="space-y-4 mb-10">
          {cliCommands.map((c) => (
            <div key={c.cmd} className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-5 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                <code className="text-sm font-bold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2.5 py-1 rounded-lg w-fit">
                  {c.cmd}
                </code>
                <span className="text-sm text-[#454745] dark:text-[#868685]">{c.desc}</span>
              </div>
              <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-xl p-3 overflow-x-auto">
                <code className="text-xs text-[#9fe870] font-mono">{c.example}</code>
              </pre>
            </div>
          ))}
        </div>

        {/* Output Formats */}
        <h3 className="text-xl font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-6">Output Formats</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {outputFormats.map((f) => (
            <div key={f.flag} className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[20px] p-5 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28]">
              <code className="text-sm font-bold text-[#163300] dark:text-[#9fe870] bg-[#e2f6d5] dark:bg-[rgba(159,232,112,0.12)] px-2.5 py-1 rounded-lg">
                {f.flag}
              </code>
              <p className="mt-2 text-sm text-[#454745] dark:text-[#868685]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: API Access */}
      <section className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-black leading-[0.9] tracking-tight text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">
          API Access
        </h2>
        <p className="text-[#454745] dark:text-[#868685] mb-10 max-w-2xl leading-relaxed">
          Build custom integrations with our REST API. The web API wraps the CLI engine and returns structured JSON.
        </p>

        {/* Search API */}
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] mb-6">
          <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">Search Endpoint</h4>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-4">
            <code className="text-sm text-[#9fe870] font-mono">POST /api/car-search</code>
          </pre>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Request body:</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-4">
            <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "query": "Maruti Swift under 5 lakh in Bangalore",
  "format": "json"
}`}
            </code>
          </pre>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Response:</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "results": [
    {
      "id": "...",
      "title": "Maruti Swift VXI 2019",
      "price": 450000,
      "score": 87,
      "city": "Bangalore",
      ...
    }
  ],
  "count": 42,
  "parsed_filters": {
    "make": "Maruti",
    "model": "Swift",
    "max_price": 500000,
    "city": "Bangalore"
  }
}`}
            </code>
          </pre>
        </div>

        {/* Chat API */}
        <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] mb-6">
          <h4 className="text-lg font-bold text-[#0e0f0c] dark:text-[#e8ebe6] mb-3">Chat Endpoint</h4>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto mb-4">
            <code className="text-sm text-[#9fe870] font-mono">POST /api/chat</code>
          </pre>
          <p className="text-sm text-[#454745] dark:text-[#868685] mb-3">Request body:</p>
          <pre className="bg-[#0e0f0c] dark:bg-[#0e0f0c] rounded-2xl p-4 overflow-x-auto">
            <code className="text-sm text-[#e8ebe6] font-mono">
{`{
  "messages": [
    { "role": "user", "content": "Find me a good sedan under 8 lakh in Delhi" }
  ]
}`}
            </code>
          </pre>
          <p className="text-sm text-[#454745] dark:text-[#868685] mt-3">
            Returns a streaming response with car data embedded. Requires an LLM API key for the chat feature.
          </p>
        </div>

        {/* Rate Limits */}
        <div className="bg-[#0e0f0c] dark:bg-[#1a1b18] rounded-[30px] p-6 border border-[#2a2b28]">
          <h4 className="text-lg font-bold text-[#e8ebe6] mb-3">Rate Limits</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold text-[#9fe870]">Free Tier</p>
              <p className="text-sm text-[#868685]">100 requests/hour</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#9fe870]">Pro Tier</p>
              <p className="text-sm text-[#868685]">Unlimited with API key</p>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center bg-[#9fe870] text-[#163300] font-semibold text-lg px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            View Pricing Plans
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
