import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@kakehashi/db";
import { buildAskRequest, parseAnswer, questionFor } from "@/lib/ask-model";

// Live lab in Using AI Well, Chapter 3 ("If the model introduced itself honestly").
// The reader picks one of two fixed questions; nothing they type is sent. The question goes
// to OpenAI with no system message and no tools, and the model's own answer comes back.

const MODEL = process.env.OPENAI_LAB_MODEL || "gpt-4o-mini";
const PER_VISITOR_PER_HOUR = 20;
const SITE_PER_DAY = 1000;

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

  let question: string | null = null;
  try {
    question = questionFor((await req.json())?.question);
  } catch {
    question = null;
  }
  if (!question) return NextResponse.json({ error: "Unknown question." }, { status: 400 });

  const db = await getDatabase();
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const visitor = await db.checkRateLimit(await hash(ip), "book_ask_model", PER_VISITOR_PER_HOUR, 3600);
  if (!visitor.allowed) return NextResponse.json({ error: "Too many requests. Try again in an hour." }, { status: 429 });
  const site = await db.checkRateLimit("site", "book_ask_model", SITE_PER_DAY, 86400);
  if (!site.allowed) return NextResponse.json({ error: "Live mode has reached today’s limit." }, { status: 429 });

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify(buildAskRequest(MODEL, question)),
    signal: AbortSignal.timeout(20000),
  }).catch(() => null);
  if (!res || !res.ok) return NextResponse.json({ error: "The model did not answer. Try again later." }, { status: 502 });

  const answer = parseAnswer(await res.json());
  if (!answer) return NextResponse.json({ error: "The model returned no answer." }, { status: 502 });
  return NextResponse.json({ model: MODEL, question, answer }, { headers: { "cache-control": "no-store" } });
}
