import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@kakehashi/db";
import { buildRequest, cleanPrompt, parseTopLogprobs } from "@/lib/next-token";

// Live mode of the "Tokens and prediction" lab in Using AI Well, Chapter 2.
// The reader opts in; their text (at most 200 characters) is sent to OpenAI and the
// model's top next tokens come back with their probabilities. The key stays on the server.

const MODEL = process.env.OPENAI_LAB_MODEL || "gpt-4o-mini";
const PER_VISITOR_PER_HOUR = 30;
const SITE_PER_DAY = 2000;

async function hash(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function sameSite(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    return host === "www.rajagobalan.com" || host === "rajagobalan.com" || host === "localhost";
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json({ error: "Live mode is not available." }, { status: 503 });
  if (!sameSite(req)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });

  let text: string | null = null;
  try {
    text = cleanPrompt((await req.json())?.text);
  } catch {
    text = null;
  }
  if (!text) return NextResponse.json({ error: "Send 1 to 200 characters of text." }, { status: 400 });

  const db = await getDatabase();
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const visitor = await db.checkRateLimit(await hash(ip), "book_next_token", PER_VISITOR_PER_HOUR, 3600);
  if (!visitor.allowed) return NextResponse.json({ error: "Too many requests. Try again in an hour." }, { status: 429 });
  const site = await db.checkRateLimit("site", "book_next_token", SITE_PER_DAY, 86400);
  if (!site.allowed) return NextResponse.json({ error: "Live mode has reached today’s limit." }, { status: 429 });

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify(buildRequest(MODEL, text)),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);
  if (!res || !res.ok) return NextResponse.json({ error: "The model did not answer. Try again later." }, { status: 502 });

  const candidates = parseTopLogprobs(await res.json());
  if (!candidates.length) return NextResponse.json({ error: "The model returned no probabilities." }, { status: 502 });
  return NextResponse.json({ model: MODEL, candidates }, { headers: { "cache-control": "no-store" } });
}
