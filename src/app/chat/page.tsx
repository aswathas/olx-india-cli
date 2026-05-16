"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { PROVIDERS, ProviderCard } from "@/components/ProviderCard";
import { ChatMessage, LoadingDots, type Message } from "@/components/ChatMessage";
import { ApiKeyInput } from "@/components/ApiKeyInput";

const EXAMPLE_QUERIES = [
  "Find me a Maruti Swift diesel under 5 lakh in Bangalore",
  "Compare Honda City vs Hyundai Verna under 8 lakh",
  "What are the best deals on SUVs in Mumbai?",
];

export default function ChatPage() {
  const [provider, setProvider] = useState("deepseek");
  const [apiKey, setApiKey] = useState("");
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Load persisted state on mount
  useEffect(() => {
    try {
      const savedProvider = localStorage.getItem("chat_provider");
      const savedApiKey = localStorage.getItem("chat_apikey");
      if (savedProvider) setProvider(savedProvider);
      if (savedApiKey) setApiKey(savedApiKey);
      if (savedApiKey) setConnected(true);
    } catch {
      // localStorage not available
    }
  }, []);

  // Save state changes
  useEffect(() => {
    try {
      localStorage.setItem("chat_provider", provider);
      localStorage.setItem("chat_apikey", apiKey);
    } catch {
      // localStorage not available
    }
  }, [provider, apiKey]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleConnect = useCallback(() => {
    if (apiKey.trim()) {
      setConnected(true);
    }
  }, [apiKey]);

  const handleSendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading || !connected) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Build message history for API
      const chatHistory = [...messages, userMessage]
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          provider,
          apiKey,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let assistantContent = "";
      let assistantId = `assistant-${Date.now()}`;
      let currentToolCalls: Array<{ name: string; args: Record<string, unknown> }> = [];

      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: "",
          timestamp: Date.now(),
        },
      ]);

      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);

          if (data === "[DONE]") continue;

          try {
            const parsed = JSON.parse(data);

            if (parsed.type === "tool_call") {
              // Add tool call message
              const toolMsg: Message = {
                id: `tool-${Date.now()}-${parsed.name}`,
                role: "tool",
                content: "",
                timestamp: Date.now(),
                toolCall: {
                  name: parsed.name,
                  status: "loading",
                },
              };
              setMessages((prev) => [...prev, toolMsg]);
              currentToolCalls.push({ name: parsed.name, args: parsed.args });
            } else if (parsed.type === "tool_done") {
              // Mark all tool calls as done
              setMessages((prev) =>
                prev.map((m) =>
                  m.role === "tool" && m.toolCall?.status === "loading"
                    ? { ...m, toolCall: { ...m.toolCall, status: "done" } }
                    : m
                )
              );
            } else if (parsed.type === "content") {
              assistantContent += parsed.content;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: assistantContent }
                    : m
                )
              );
            } else if (parsed.type === "error") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: parsed.content, error: true }
                    : m
                )
              );
            }
          } catch {
            // Skip unparseable lines
          }
        }
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content: `Connection error: ${errorMsg}. Please check your API key and try again.`,
          error: true,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, [input, isLoading, connected, messages, provider, apiKey]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage]
  );

  const handleExampleClick = useCallback(
    (query: string) => {
      if (!connected) return;
      setInput(query);
      setTimeout(() => inputRef.current?.focus(), 0);
    },
    [connected]
  );

  const selectedProvider = PROVIDERS.find((p) => p.id === provider);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-white dark:bg-[#0e0f0c]">
      {/* Top Bar */}
      <div className="border-b border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] bg-white/80 dark:bg-[#0e0f0c]/80 backdrop-blur-md px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-3 flex-wrap">
          <h1 className="font-black text-[#0e0f0c] dark:text-[#e8ebe6] text-lg mr-2">
            OLX Car Finder AI
          </h1>

          {/* Provider selector */}
          <select
            value={provider}
            onChange={(e) => {
              setProvider(e.target.value);
              setConnected(false);
            }}
            className="px-3 py-2 rounded-full border border-[rgba(14,15,12,0.12)] dark:border-[#2a2b28] bg-white dark:bg-[#1a1b18] text-[#0e0f0c] dark:text-[#e8ebe6] text-sm focus:outline-none focus:ring-2 focus:ring-[#9fe870]/50 cursor-pointer"
          >
            {PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* API Key */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setConnected(false);
              }}
              placeholder="API Key…"
              className="w-full px-3 py-2 rounded-full border border-[rgba(14,15,12,0.12)] dark:border-[#2a2b28] bg-white dark:bg-[#1a1b18] text-[#0e0f0c] dark:text-[#e8ebe6] text-sm placeholder:text-[#868685] focus:outline-none focus:ring-2 focus:ring-[#9fe870]/50"
            />
          </div>

          {/* Connect button */}
          <button
            onClick={handleConnect}
            disabled={!apiKey.trim()}
            className="px-5 py-2 rounded-full bg-[#9fe870] text-[#163300] text-sm font-semibold hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            Connect
          </button>

          {/* Status */}
          <div className="flex items-center gap-1.5">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                connected
                  ? "bg-[#9fe870] shadow-[0_0_8px_rgba(159,232,112,0.5)]"
                  : "bg-[#868685]"
              }`}
            />
            <span className="text-xs text-[#868685]">
              {connected ? "Connected" : "Disconnected"}
            </span>
          </div>
        </div>
      </div>

      {/* Chat Area / Empty State */}
      {messages.length === 0 && !isLoading ? (
        /* Empty State */
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-12 sm:py-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-black text-[#0e0f0c] dark:text-[#e8ebe6] leading-[0.9] tracking-tight mb-4">
                Your AI Car Buying
                <br />
                <span className="text-[#9fe870]">Assistant</span>
              </h2>
              <p className="text-lg text-[#454745] dark:text-[#868685] max-w-xl mx-auto">
                Connect your preferred AI provider and ask about any car
              </p>
            </div>

            {/* Provider Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {PROVIDERS.map((p) => (
                <ProviderCard
                  key={p.id}
                  provider={p}
                  selected={provider === p.id}
                  onClick={() => {
                    setProvider(p.id);
                    inputRef.current?.focus();
                  }}
                />
              ))}
            </div>

            {/* API Key Input */}
            <div className="mb-12 max-w-lg mx-auto">
              <ApiKeyInput
                provider={provider}
                apiKey={apiKey}
                onApiKeyChange={(key) => {
                  setApiKey(key);
                  setConnected(false);
                }}
              />
            </div>

            {/* Example Queries */}
            {connected && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#868685] text-center mb-4">
                  Try asking…
                </h3>
                {EXAMPLE_QUERIES.map((query, i) => (
                  <button
                    key={i}
                    onClick={() => handleExampleClick(query)}
                    className="w-full text-left p-4 rounded-2xl border border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] bg-[#f8f9f6] dark:bg-[#1a1b18] text-sm text-[#0e0f0c] dark:text-[#e8ebe6] hover:border-[#9fe870]/50 hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    <span className="text-[#9fe870] mr-2">→</span>
                    {query}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Messages */
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto"
        >
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isLoading && <LoadingDots />}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {/* Input Bar */}
      <div className="border-t border-[rgba(14,15,12,0.08)] dark:border-[#2a2b28] bg-white dark:bg-[#0e0f0c] px-4 py-3">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              connected
                ? "Ask about any car…"
                : "Connect an API key to start chatting…"
            }
            disabled={!connected || isLoading}
            className="flex-1 px-5 py-3 rounded-full border border-[rgba(14,15,12,0.12)] dark:border-[#2a2b28] bg-white dark:bg-[#1a1b18] text-[#0e0f0c] dark:text-[#e8ebe6] text-sm placeholder:text-[#868685] focus:outline-none focus:ring-2 focus:ring-[#9fe870]/50 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            onClick={handleSendMessage}
            disabled={!connected || !input.trim() || isLoading}
            className="px-6 py-3 rounded-full bg-[#9fe870] text-[#163300] text-sm font-semibold hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
            Send
          </button>
        </div>
        {selectedProvider && (
          <div className="max-w-3xl mx-auto mt-1.5 text-center">
            <span className="text-xs text-[#868685]">
              Powered by {selectedProvider.name} • Your API key is sent directly to {selectedProvider.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
