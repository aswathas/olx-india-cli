import { NextRequest } from "next/server";

const CLI_PATH = "/home/aswath/printing-press/library/olx/olx-pp-cli";

const SYSTEM_PROMPT = `You are a car buying assistant for OLX India. You help users find the best used cars available on OLX India. When the user asks about cars, use the available tools to search and analyze listings.

Guidelines:
- Be helpful, concise, and specific
- When presenting car results, format them clearly with key details: make, model, year, price, km driven, fuel type, city
- Always mention the price in lakhs (e.g., "₹4.5 lakh")
- If you find deals, highlight why they are good deals
- Compare cars when asked, highlighting pros and cons
- Suggest alternatives when appropriate
- If no results are found, suggest broadening the search criteria`;

interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: "search_cars",
    description: "Search for used cars on OLX India using natural language",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Natural language search query, e.g. 'diesel Swift under 5 lakh in Bangalore'",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_best_cars",
    description: "Get top 5 best-value car picks with scores and reasons",
    parameters: {
      type: "object",
      properties: {
        make: { type: "string", description: "Car brand" },
        model: { type: "string", description: "Car model" },
        max_price: { type: "number", description: "Maximum price in INR" },
        city: { type: "string", description: "City name" },
      },
    },
  },
  {
    name: "get_deals",
    description: "Find underpriced cars that are good deals",
    parameters: {
      type: "object",
      properties: {
        make: { type: "string", description: "Car brand" },
        city: { type: "string", description: "City name" },
      },
    },
  },
  {
    name: "score_car",
    description: "Score a specific car listing 0-100 with breakdown",
    parameters: {
      type: "object",
      properties: {
        listing_id: { type: "string", description: "The OLX listing ID" },
      },
      required: ["listing_id"],
    },
  },
  {
    name: "get_market_overview",
    description: "Get market summary for a city: average prices, distribution",
    parameters: {
      type: "object",
      properties: {
        city: { type: "string", description: "City name" },
      },
    },
  },
];

async function executeTool(
  name: string,
  args: Record<string, unknown>
): Promise<string> {
  const { execFile } = await import("child_process");
  const { promisify } = await import("util");
  const execFileAsync = promisify(execFile);

  let cmd: string;
  let cmdArgs: string[];

  switch (name) {
    case "search_cars":
      cmd = CLI_PATH;
      cmdArgs = ["cars", "ask", String(args.query || ""), "--json"];
      break;
    case "get_best_cars": {
      cmd = CLI_PATH;
      cmdArgs = ["cars", "best", "--json"];
      if (args.make) cmdArgs.push("--make", String(args.make));
      if (args.model) cmdArgs.push("--model", String(args.model));
      if (args.max_price) cmdArgs.push("--max-price", String(args.max_price));
      if (args.city) cmdArgs.push("--city", String(args.city));
      break;
    }
    case "get_deals": {
      cmd = CLI_PATH;
      cmdArgs = ["cars", "deals", "--json"];
      if (args.make) cmdArgs.push("--make", String(args.make));
      if (args.city) cmdArgs.push("--city", String(args.city));
      break;
    }
    case "score_car":
      cmd = CLI_PATH;
      cmdArgs = ["cars", "score", String(args.listing_id || ""), "--json"];
      break;
    case "get_market_overview": {
      cmd = CLI_PATH;
      cmdArgs = ["cars", "market", "--json"];
      if (args.city) cmdArgs.push("--city", String(args.city));
      break;
    }
    default:
      return JSON.stringify({ error: `Unknown tool: ${name}` });
  }

  try {
    const { stdout, stderr } = await execFileAsync(cmd, cmdArgs, {
      timeout: 30000,
      maxBuffer: 1024 * 1024 * 5,
    });

    if (stderr && !stdout) {
      return JSON.stringify({ error: stderr.slice(0, 500) });
    }

    return stdout || JSON.stringify({ result: "No output" });
  } catch (error: unknown) {
    const execError = error as { stderr?: string; message?: string };
    const errMsg = execError.stderr || execError.message || "Unknown error";
    return JSON.stringify({ error: errMsg.slice(0, 500) });
  }
}

// Build provider-specific request payloads
function buildOpenAICompatiblePayload(
  messages: Array<{ role: string; content: string }>,
  model: string,
  stream: boolean
) {
  return {
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ],
    tools: TOOL_DEFINITIONS.map((t) => ({
      type: "function",
      function: t,
    })),
    tool_choice: "auto",
    stream,
  };
}

function buildClaudePayload(
  messages: Array<{ role: string; content: string }>,
  stream: boolean
) {
  return {
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages,
    tools: TOOL_DEFINITIONS.map((t) => ({
      name: t.name,
      description: t.description,
      input_schema: t.parameters,
    })),
    tool_choice: { type: "auto" },
    stream,
  };
}

function buildGeminiPayload(
  messages: Array<{ role: string; content: string }>
) {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  return {
    contents,
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    tools: [{ functionDeclarations: TOOL_DEFINITIONS }],
    toolConfig: { functionCallingConfig: { mode: "AUTO" } },
  };
}

interface ChatRequestBody {
  messages: Array<{ role: string; content: string }>;
  provider: string;
  apiKey: string;
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as ChatRequestBody;
  const { messages, provider, apiKey } = body;

  if (!messages || !provider || !apiKey) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  // Handle with tool calling loop for non-streaming mode
  // We use a multi-turn approach: call LLM, check for tool calls, execute tools, loop
  return handleChatWithTools(messages, provider, apiKey);
}

async function handleChatWithTools(
  messages: Array<{ role: string; content: string }>,
  provider: string,
  apiKey: string
): Promise<Response> {
  const maxIterations = 5;
  let currentMessages = [...messages];

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for (let iteration = 0; iteration < maxIterations; iteration++) {
          const result = await callLLM(currentMessages, provider, apiKey);

          if (result.error) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "error", content: result.error })}\n\n`
              )
            );
            break;
          }

          // Check for tool calls
          const toolCalls = result.toolCalls;

          if (toolCalls && toolCalls.length > 0) {
            // Signal tool calls to client
            for (const tc of toolCalls) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({
                    type: "tool_call",
                    name: tc.name,
                    args: tc.args,
                  })}\n\n`
                )
              );
            }

            // Execute each tool and collect results
            for (const tc of toolCalls) {
              const toolResult = await executeTool(tc.name, tc.args);

              // Add assistant message with tool call, then tool result
              if (provider === "openai" || provider === "deepseek") {
                currentMessages.push({
                  role: "assistant",
                  content: "",
                } as typeof currentMessages[0]);
                currentMessages.push({
                  role: "tool",
                  content: `Tool ${tc.name} result: ${toolResult}`,
                } as typeof currentMessages[0]);
              } else if (provider === "claude") {
                currentMessages.push({
                  role: "assistant",
                  content: `I'll use ${tc.name} to look that up.`,
                });
                currentMessages.push({
                  role: "user",
                  content: `Tool result for ${tc.name}: ${toolResult}`,
                });
              } else {
                currentMessages.push({
                  role: "model",
                  content: `Tool result for ${tc.name}: ${toolResult}`,
                } as typeof currentMessages[0]);
              }
            }

            // Signal tool completion
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "tool_done" })}\n\n`
              )
            );

            // Continue loop to get final response
            continue;
          }

          // No tool calls — this is the final text response
          if (result.content) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "content",
                  content: result.content,
                })}\n\n`
              )
            );
          }

          break;
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "error", content: message })}\n\n`
          )
        );
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

interface LLMResult {
  content: string | null;
  toolCalls: Array<{ name: string; args: Record<string, unknown> }> | null;
  error: string | null;
}

async function callLLM(
  messages: Array<{ role: string; content: string }>,
  provider: string,
  apiKey: string
): Promise<LLMResult> {
  try {
    switch (provider) {
      case "deepseek": {
        const res = await fetch(
          "https://api.deepseek.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(
              buildOpenAICompatiblePayload(messages, "deepseek-chat", false)
            ),
          }
        );

        if (!res.ok) {
          const err = await res.text();
          return { content: null, toolCalls: null, error: `DeepSeek API error: ${err.slice(0, 300)}` };
        }

        const data = await res.json();
        const choice = data.choices?.[0];
        const toolCalls = choice?.message?.tool_calls?.map(
          (tc: { function: { name: string; arguments: string } }) => ({
            name: tc.function.name,
            args: JSON.parse(tc.function.arguments),
          })
        );

        return {
          content: choice?.message?.content || null,
          toolCalls: toolCalls?.length > 0 ? toolCalls : null,
          error: null,
        };
      }

      case "openai": {
        const res = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(
              buildOpenAICompatiblePayload(messages, "gpt-4o", false)
            ),
          }
        );

        if (!res.ok) {
          const err = await res.text();
          return { content: null, toolCalls: null, error: `OpenAI API error: ${err.slice(0, 300)}` };
        }

        const data = await res.json();
        const choice = data.choices?.[0];
        const toolCalls = choice?.message?.tool_calls?.map(
          (tc: { function: { name: string; arguments: string } }) => ({
            name: tc.function.name,
            args: JSON.parse(tc.function.arguments),
          })
        );

        return {
          content: choice?.message?.content || null,
          toolCalls: toolCalls?.length > 0 ? toolCalls : null,
          error: null,
        };
      }

      case "claude": {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(buildClaudePayload(messages, false)),
        });

        if (!res.ok) {
          const err = await res.text();
          return { content: null, toolCalls: null, error: `Claude API error: ${err.slice(0, 300)}` };
        }

        const data = await res.json();
        const content: string[] = [];
        const toolCalls: Array<{ name: string; args: Record<string, unknown> }> = [];

        for (const block of data.content || []) {
          if (block.type === "text") {
            content.push(block.text);
          } else if (block.type === "tool_use") {
            toolCalls.push({
              name: block.name,
              args: block.input,
            });
          }
        }

        return {
          content: content.join("\n") || null,
          toolCalls: toolCalls.length > 0 ? toolCalls : null,
          error: null,
        };
      }

      case "gemini": {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(buildGeminiPayload(messages)),
          }
        );

        if (!res.ok) {
          const err = await res.text();
          return { content: null, toolCalls: null, error: `Gemini API error: ${err.slice(0, 300)}` };
        }

        const data = await res.json();
        const candidate = data.candidates?.[0];
        const content: string[] = [];
        const toolCalls: Array<{ name: string; args: Record<string, unknown> }> = [];

        for (const part of candidate?.content?.parts || []) {
          if (part.text) {
            content.push(part.text);
          } else if (part.functionCall) {
            toolCalls.push({
              name: part.functionCall.name,
              args: part.functionCall.args,
            });
          }
        }

        return {
          content: content.join("\n") || null,
          toolCalls: toolCalls.length > 0 ? toolCalls : null,
          error: null,
        };
      }

      default:
        return {
          content: null,
          toolCalls: null,
          error: `Unknown provider: ${provider}`,
        };
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { content: null, toolCalls: null, error: message };
  }
}
