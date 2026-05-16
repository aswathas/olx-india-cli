interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = "bash" }: CodeBlockProps) {
  return (
    <div className="relative group">
      <div className="bg-[#0e0f0c] dark:bg-[#1a1b18] rounded-2xl overflow-hidden border border-[rgba(14,15,12,0.12)] dark:border-[#2a2b28]">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.06)]">
          <div className="w-3 h-3 rounded-full bg-[#d03238]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffd11a]"></div>
          <div className="w-3 h-3 rounded-full bg-[#9fe870]"></div>
          <span className="ml-2 text-xs text-[#868685] font-mono">{language}</span>
        </div>
        <pre className="p-4 sm:p-6 overflow-x-auto">
          <code className="text-sm sm:text-base text-[#9fe870] font-mono leading-relaxed whitespace-pre">
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
