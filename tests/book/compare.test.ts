import { expect, test, describe, beforeAll, afterEach, vi } from "vitest";
import { NextRequest } from "next/server";
import { buildCompareRequest, cleanText } from "../../apps/web/lib/compare";
import { POST } from "../../apps/web/app/api/book/compare/route";

beforeAll(() => {
  process.env.MOCK_DB = "true";
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.OPENAI_API_KEY;
});

const req = (body: unknown, origin = "https://www.rajagobalan.com") =>
  new NextRequest("http://localhost/api/book/compare", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-forwarded-for": "203.0.113.9" },
    body: JSON.stringify(body),
  });

describe("book compare helpers", () => {
  test("cleanText trims and caps length", () => {
    expect(cleanText("  Write an email \r\n")).toBe("Write an email");
    expect(cleanText("")).toBeNull();
    expect(cleanText(5)).toBeNull();
    expect(cleanText("x".repeat(2001))).toBeNull();
  });

  test("buildCompareRequest sends the prompt alone", () => {
    const r = buildCompareRequest("gpt-4o-mini", "Hi") as Record<string, unknown>;
    expect(r.messages).toEqual([{ role: "user", content: "Hi" }]);
    expect(r.tools).toBeUndefined();
  });
});

describe("POST /api/book/compare", () => {
  test("503 without a key, 403 from another site, 400 without both prompts", async () => {
    expect((await POST(req({ weak: "a", built: "b" }))).status).toBe(503);
    process.env.OPENAI_API_KEY = "test";
    expect((await POST(req({ weak: "a", built: "b" }, "https://evil.example"))).status).toBe(403);
    expect((await POST(req({ weak: "a" }))).status).toBe(400);
  });

  test("returns both answers", async () => {
    process.env.OPENAI_API_KEY = "test";
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      const prompt = JSON.parse(init.body as string).messages[0].content;
      return new Response(JSON.stringify({ choices: [{ message: { content: `Answer to ${prompt}` } }] }), { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(req({ weak: "Write an email", built: "You are a coordinator. Write an email." }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      model: "gpt-4o-mini",
      weak: "Answer to Write an email",
      built: "Answer to You are a coordinator. Write an email.",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
