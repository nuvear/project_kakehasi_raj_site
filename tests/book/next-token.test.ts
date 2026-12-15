import { expect, test, describe, beforeAll, afterEach, vi } from "vitest";
import { NextRequest } from "next/server";
import { cleanPrompt, parseTopLogprobs, buildRequest } from "../../apps/web/lib/next-token";
import { POST } from "../../apps/web/app/api/book/next-token/route";

beforeAll(() => {
  process.env.MOCK_DB = "true";
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.OPENAI_API_KEY;
});

const req = (body: unknown, origin = "https://www.rajagobalan.com") =>
  new NextRequest("http://localhost/api/book/next-token", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-forwarded-for": "203.0.113.7" },
    body: JSON.stringify(body),
  });

describe("book next-token helpers", () => {
  test("cleanPrompt trims, collapses spaces and caps length", () => {
    expect(cleanPrompt("  The ferry \n leaves at ")).toBe("The ferry leaves at");
    expect(cleanPrompt("")).toBeNull();
    expect(cleanPrompt(42)).toBeNull();
    expect(cleanPrompt("x".repeat(201))).toBeNull();
  });

  test("parseTopLogprobs converts logprobs to sorted percentages", () => {
    const body = { choices: [{ logprobs: { content: [{ top_logprobs: [
      { token: " Friday", logprob: Math.log(0.028) },
      { token: " Saturday", logprob: Math.log(0.924) },
    ] }] } }] };
    expect(parseTopLogprobs(body)).toEqual([
      { token: " Saturday", probability: 92.4 },
      { token: " Friday", probability: 2.8 },
    ]);
    expect(parseTopLogprobs({})).toEqual([]);
  });

  test("buildRequest asks for one token with top logprobs", () => {
    const r = buildRequest("gpt-4o-mini", "Hi");
    expect(r.max_completion_tokens).toBe(1);
    expect(r.logprobs).toBe(true);
    expect(r.top_logprobs).toBe(8);
  });
});

describe("POST /api/book/next-token", () => {
  test("503 without a key", async () => {
    expect((await POST(req({ text: "Hi" }))).status).toBe(503);
  });

  test("403 from another site, 400 for bad text", async () => {
    process.env.OPENAI_API_KEY = "test";
    expect((await POST(req({ text: "Hi" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(req({ text: "" }))).status).toBe(400);
  });

  test("returns candidates from the model", async () => {
    process.env.OPENAI_API_KEY = "test";
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ choices: [{ logprobs: { content: [{ top_logprobs: [
      { token: " Saturday", logprob: Math.log(0.9) },
    ] }] } }] }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(req({ text: "The Toa Payoh alumni dinner is on" }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.model).toBe("gpt-4o-mini");
    expect(json.candidates[0]).toEqual({ token: " Saturday", probability: 90 });
    const sent = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(sent.messages[1].content).toBe("The Toa Payoh alumni dinner is on");
  });
});
