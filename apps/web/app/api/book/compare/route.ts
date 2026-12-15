import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@kakehashi/db";
import { buildCompareRequest, cleanText, parseAnswer } from "@/lib/compare";

// Live mode of the CRAFT prompt builder in Using AI Well, Chapter 5.
// When the reader presses "Try both", their bare request and their built prompt (each at most
// 2,000 characters) go to OpenAI, and the two answers come back to show side by side.

const MODEL = process.env.OPENAI_LAB_MODEL || "gpt-4o-mini";
const PER_VISITOR_PER_HOUR = 10;
const SITE_PER_DAY = 500;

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

async function ask(key: string, prompt: string): Promise<string | null> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify(buildCompareRequest(MODEL, prompt)),
    signal: AbortSignal.timeout(25000),
  }).catch(() => null);
  if (!res || !res.ok) return null;
  return parseAnswer(await res.json().catch(() => null));
}

export async function POST(req: NextRequest) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json({ error: "Live mode is not available." }, { status: 503 });
  if (!sameSite(req)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });

  let weak: string | null = null;
  let built: string | null = null;
  try {
    const body = await req.json();
    weak = cleanText(body?.weak);
    built = cleanText(body?.built);
  } catch {
    weak = built = null;
  }
  if (!weak || !built) return NextResponse.json({ error: "Send two prompts of 1 to 2,000 characters." }, { status: 400 });

  const db = await getDatabase();
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const visitor = await db.checkRateLimit(await hash(ip), "book_compare", PER_VISITOR_PER_HOUR, 3600);
  if (!visitor.allowed) return NextResponse.json({ error: "Too many requests. Try again in an hour." }, { status: 429 });
  const site = await db.checkRateLimit("site", "book_compare", SITE_PER_DAY, 86400);
  if (!site.allowed) return NextResponse.json({ error: "Live mode has reached today’s limit." }, { status: 429 });

  const [weakAnswer, builtAnswer] = await Promise.all([ask(key, weak), ask(key, built)]);
  if (!weakAnswer || !builtAnswer) return NextResponse.json({ error: "The model did not answer. Try again later." }, { status: 502 });
  return NextResponse.json({ model: MODEL, weak: weakAnswer, built: builtAnswer }, { headers: { "cache-control": "no-store" } });
}
