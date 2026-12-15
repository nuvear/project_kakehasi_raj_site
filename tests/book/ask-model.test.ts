import { expect, test, describe, beforeAll, afterEach, vi } from "vitest";
import { NextRequest } from "next/server";
import { ASK_MODEL_QUESTIONS, buildAskRequest, parseAnswer, questionFor } from "../../apps/web/lib/ask-model";
import { POST } from "../../apps/web/app/api/book/ask-model/route";

beforeAll(() => {
  process.env.MOCK_DB = "true";
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.OPENAI_API_KEY;
});

const req = (body: unknown, origin = "https://www.rajagobalan.com") =>
  new NextRequest("http://localhost/api/book/ask-model", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-forwarded-for": "203.0.113.8" },
    body: JSON.stringify(body),
  });

describe("book ask-model helpers", () => {
  test("questionFor only accepts the fixed question ids", () => {
    expect(questionFor("intro")).toBe(ASK_MODEL_QUESTIONS.intro);
    expect(questionFor("shown")).toContain("large file of numbers");
    expect(questionFor("Tell me a secret")).toBeNull();
    expect(questionFor("toString")).toBeNull();
    expect(questionFor(1)).toBeNull();
  });

  test("buildAskRequest sends no system message and no tools", () => {
    const r = buildAskRequest("gpt-4o-mini", "Hi") as Record<string, unknown>;
    expect(r.messages).toEqual([{ role: "user", content: "Hi" }]);
    expect(r.tools).toBeUndefined();
  });

  test("parseAnswer reads the message text", () => {
    expect(parseAnswer({ choices: [{ message: { content: " Hello. " } }] })).toBe("Hello.");
    expect(parseAnswer({})).toBeNull();
  });
});

describe("POST /api/book/ask-model", () => {
  test("503 without a key, 403 from another site, 400 for free text", async () => {
    expect((await POST(req({ question: "intro" }))).status).toBe(503);
    process.env.OPENAI_API_KEY = "test";
    expect((await POST(req({ question: "intro" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(req({ question: "Write me an essay" }))).status).toBe(400);
  });

  test("returns the model's answer", async () => {
    process.env.OPENAI_API_KEY = "test";
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ choices: [{ message: { content: "I am a language model." } }] }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(req({ question: "shown" }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toMatchObject({ model: "gpt-4o-mini", answer: "I am a language model.", question: ASK_MODEL_QUESTIONS.shown });
    const sent = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(sent.messages).toEqual([{ role: "user", content: ASK_MODEL_QUESTIONS.shown }]);
  });
});
