"use client";

import type { ReactNode } from "react";

export interface Message {
  id: string;
  role: "user" | "assistant" | "system" | "tool";
  content: string;
  toolCall?: {
    name: string;
    status: "loading" | "done" | "error";
  };
  error?: boolean;
  timestamp: number;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] sm:max-w-[70%]">
          <div className="bg-[#0e0f0c] dark:bg-[#2a2b28] text-white dark:text-[#e8ebe6] px-5 py-3 rounded-2xl rounded-br-md text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </div>
          <div className="text-xs text-[#868685] mt-1 text-right">
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    );
  }

  if (message.role === "tool" && message.toolCall) {
    return (
      <div className="flex justify-start">
        <div className="max-w-[80%] sm:max-w-[70%]">
          <div className="bg-[#e2f6d5]/30 dark:bg-[rgba(159,232,112,0.08)] border border-[#9fe870]/30 dark:border-[rgba(159,232,112,0.15)] px-5 py-3 rounded-2xl rounded-bl-md text-sm">
            <div className="flex items-center gap-2 text-[#163300] dark:text-[#9fe870] font-medium">
              {message.toolCall.status === "loading" && (
                <>
                  <LoadingSpinner />
                  <span>Searching OLX India…</span>
                </>
              )}
              {message.toolCall.status === "done" && (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Found results via {message.toolCall.name}</span>
                </>
              )}
              {message.toolCall.status === "error" && (
                <>
                  <svg className="w-4 h-4 text-[#d03238]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-[#d03238]">Search failed</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] sm:max-w-[70%]">
        <div
          className={`px-5 py-3 rounded-2xl rounded-bl-md text-sm leading-relaxed ${
            message.error
              ? "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
              : "bg-[#f8f9f6] dark:bg-[#1a1b18] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] text-[#0e0f0c] dark:text-[#e8ebe6]"
          }`}
        >
          <div className="whitespace-pre-wrap prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5 prose-headings:my-2 prose-pre:bg-[#0e0f0c] dark:prose-pre:bg-[#2a2b28] prose-pre:text-[#e8ebe6]">
            <FormattedContent content={message.content} />
          </div>
        </div>
        <div className="text-xs text-[#868685] mt-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}

function FormattedContent({ content }: { content: string }) {
  // Simple markdown-like rendering for car data
  const lines = content.split("\n");
  const elements: ReactNode[] = [];
  let currentListItems: ReactNode[] = [];

  function flushList(keyPrefix: string) {
    if (currentListItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-list`} className="list-disc pl-4 space-y-0.5">
          {currentListItems}
        </ul>
      );
      currentListItems = [];
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Bold text
    const boldFormatted = line.replace(
      /\*\*(.*?)\*\*/g,
      "<strong>$1</strong>"
    );

    // Inline code
    const codeFormatted = boldFormatted.replace(
      /`([^`]+)`/g,
      '<code class="bg-[#e8ebe6] dark:bg-[#2a2b28] px-1.5 py-0.5 rounded text-xs font-mono">$1</code>'
    );

    // Bullet points
    if (line.startsWith("- ") || line.startsWith("• ")) {
      currentListItems.push(
        <li key={`li-${i}`} dangerouslySetInnerHTML={{ __html: codeFormatted.slice(2) }} />
      );
      continue;
    }

    // Flush any pending list items before non-list content
    flushList(`fl-${i}`);

    // Numbered items
    const numberedMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numberedMatch) {
      elements.push(
        <div key={`num-${i}`} className="flex gap-2 my-0.5">
          <span className="text-[#9fe870] font-bold min-w-[1.25rem]">
            {numberedMatch[1]}.
          </span>
          <span dangerouslySetInnerHTML={{ __html: codeFormatted.replace(/^\d+\.\s+/, "") }} />
        </div>
      );
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      elements.push(
        <h4 key={`h-${i}`} className="font-bold text-base mt-2 mb-1" dangerouslySetInnerHTML={{ __html: codeFormatted.slice(4) }} />
      );
      continue;
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h3 key={`h-${i}`} className="font-bold text-lg mt-2 mb-1" dangerouslySetInnerHTML={{ __html: codeFormatted.slice(3) }} />
      );
      continue;
    }

    // Empty lines
    if (line.trim() === "") {
      elements.push(<div key={`br-${i}`} className="h-2" />);
      continue;
    }

    // Regular text
    elements.push(
      <p key={`p-${i}`} className="my-0.5" dangerouslySetInnerHTML={{ __html: codeFormatted }} />
    );
  }

  // Flush any remaining list items
  flushList("end");

  return <>{elements}</>;
}

function LoadingSpinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export function LoadingDots() {
  return (
    <div className="flex justify-start">
      <div className="bg-[#f8f9f6] dark:bg-[#1a1b18] border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] px-5 py-4 rounded-2xl rounded-bl-md">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#454745] dark:bg-[#868685] animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 rounded-full bg-[#454745] dark:bg-[#868685] animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 rounded-full bg-[#454745] dark:bg-[#868685] animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
