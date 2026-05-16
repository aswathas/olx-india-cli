import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const CLI_PATH = "/home/aswath/printing-press/library/olx/olx-pp-cli";
const CLI_TIMEOUT = 30000;

interface ScoreResponse {
  score: number | null;
  breakdown: {
    priceFairness?: number;
    age?: number;
    kmWear?: number;
    owners?: number;
    trust?: number;
    [key: string]: unknown;
  };
  adId: string;
  error?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const adId = body.adId as string;

    if (!adId || typeof adId !== "string" || adId.trim().length === 0) {
      return NextResponse.json(
        { error: "adId is required", score: null, breakdown: {}, adId: "" } satisfies ScoreResponse,
        { status: 400 }
      );
    }

    const { stdout } = await execFileAsync(
      CLI_PATH,
      ["cars", "score", adId.trim(), "--json"],
      {
        timeout: CLI_TIMEOUT,
        maxBuffer: 5 * 1024 * 1024,
      }
    );

    let scoreData: Record<string, unknown>;
    try {
      scoreData = JSON.parse(stdout);
    } catch {
      return NextResponse.json(
        {
          error: "Failed to parse scoring result",
          score: null,
          breakdown: {},
          adId: adId.trim(),
        } satisfies ScoreResponse,
        { status: 500 }
      );
    }

    const response: ScoreResponse = {
      score: (scoreData.score as number) ?? (scoreData.total as number) ?? null,
      breakdown: {
        priceFairness: (scoreData.priceFairness as number) ?? (scoreData.price_fairness as number),
        age: scoreData.age as number | undefined,
        kmWear: (scoreData.kmWear as number) ?? (scoreData.km_wear as number),
        owners: scoreData.owners as number | undefined,
        trust: scoreData.trust as number | undefined,
        ...scoreData,
      },
      adId: adId.trim(),
    };

    return NextResponse.json(response);
  } catch (error: unknown) {
    console.error("Score API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";

    if (message.includes("ETIMEDOUT") || message.includes("timed out")) {
      return NextResponse.json(
        { error: "Scoring timed out. Please try again.", score: null, breakdown: {}, adId: "" } satisfies ScoreResponse,
        { status: 408 }
      );
    }

    return NextResponse.json(
      { error: "Failed to score listing.", score: null, breakdown: {}, adId: "" } satisfies ScoreResponse,
      { status: 500 }
    );
  }
}
