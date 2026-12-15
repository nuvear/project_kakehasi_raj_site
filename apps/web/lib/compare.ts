/** Helpers for the book's Chapter 5 live lab: send a vague request and a CRAFT prompt to the same model. */

export const COMPARE_MAX_CHARS = 2000;
export const COMPARE_MAX_TOKENS = 350;

/** Trim and enforce the length cap. Returns null for unusable input. */
export function cleanText(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const text = raw.replace(/\r\n/g, "\n").trim();
  if (!text || text.length > COMPARE_MAX_CHARS) return null;
  return text;
}

/** No system message and no tools: each prompt is answered exactly as the reader would send it. */
export function buildCompareRequest(model: string, prompt: string) {
  return {
    model,
    messages: [{ role: "user", content: prompt }],
    max_completion_tokens: COMPARE_MAX_TOKENS,
  };
}

export function parseAnswer(body: unknown): string | null {
  const text = (body as { choices?: { message?: { content?: unknown } }[] })?.choices?.[0]?.message?.content;
  return typeof text === "string" && text.trim() ? text.trim() : null;
}
