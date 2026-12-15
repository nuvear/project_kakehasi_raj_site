/** Helpers for the book's Chapter 2 live lab: ask an OpenAI model for its likeliest next tokens. */

export const NEXT_TOKEN_MAX_CHARS = 200;
export const NEXT_TOKEN_TOP = 8;

export type NextTokenCandidate = { token: string; probability: number };

/** Trim, collapse runs of whitespace and enforce the length cap. Returns null for unusable input. */
export function cleanPrompt(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text || text.length > NEXT_TOKEN_MAX_CHARS) return null;
  return text;
}

/** Turn a Chat Completions response with logprobs into sorted candidates (probabilities in percent). */
export function parseTopLogprobs(body: unknown): NextTokenCandidate[] {
  const first = (body as { choices?: { logprobs?: { content?: { top_logprobs?: { token: string; logprob: number }[] }[] } }[] })
    ?.choices?.[0]?.logprobs?.content?.[0]?.top_logprobs;
  if (!Array.isArray(first)) return [];
  return first
    .filter((c) => typeof c?.token === "string" && Number.isFinite(c?.logprob))
    .map((c) => ({ token: c.token, probability: Math.round(Math.exp(c.logprob) * 1000) / 10 }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, NEXT_TOKEN_TOP);
}

export function buildRequest(model: string, text: string) {
  return {
    model,
    messages: [
      {
        role: "system",
        content:
          "You continue text. Reply with only the words that come next after the user's text, as if you were finishing their sentence. No quotes, no explanation.",
      },
      { role: "user", content: text },
    ],
    max_completion_tokens: 1,
    logprobs: true,
    top_logprobs: NEXT_TOKEN_TOP,
  };
}
