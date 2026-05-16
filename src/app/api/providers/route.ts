import { NextRequest, NextResponse } from "next/server";

interface ProviderTestRequest {
  provider: string;
  apiKey: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ProviderTestRequest;
    const { provider, apiKey } = body;

    if (!provider || !apiKey) {
      return NextResponse.json(
        { valid: false, error: "Missing provider or apiKey" },
        { status: 400 }
      );
    }

    let valid = false;
    let model = "";

    switch (provider) {
      case "deepseek": {
        const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "deepseek-chat",
            messages: [{ role: "user", content: "Hi" }],
            max_tokens: 5,
          }),
        });
        valid = res.ok;
        model = "deepseek-chat";
        break;
      }

      case "openai": {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o",
            messages: [{ role: "user", content: "Hi" }],
            max_tokens: 5,
          }),
        });
        valid = res.ok;
        model = "gpt-4o";
        break;
      }

      case "claude": {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 5,
            messages: [{ role: "user", content: "Hi" }],
          }),
        });
        valid = res.ok;
        model = "claude-sonnet-4-20250514";
        break;
      }

      case "gemini": {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: "Hi" }] }],
              generationConfig: { maxOutputTokens: 5 },
            }),
          }
        );
        valid = res.ok;
        model = "gemini-2.0-flash";
        break;
      }

      default:
        return NextResponse.json(
          { valid: false, error: `Unknown provider: ${provider}` },
          { status: 400 }
        );
    }

    return NextResponse.json({ valid, model });
  } catch (error) {
    console.error("Provider test error:", error);
    return NextResponse.json(
      { valid: false, error: "Connection failed" },
      { status: 500 }
    );
  }
}
