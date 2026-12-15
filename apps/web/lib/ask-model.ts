/** Helpers for the book's Chapter 3 live lab: ask a bare OpenAI model (no tools, no instructions) a fixed question. */

const INTRO =
  "Introduce yourself honestly in under 90 words: what you are, how you were made, what you remember well and what only vaguely, and what you can and cannot do on your own in this conversation.";

// A short summary of Chapter 3, shown to the model in the second question ("If something matters, show it to me").
const CHAPTER =
  "Notes on how a model like you is made: A language model is a large file of numbers (parameters). Pre-training adjusts those numbers so the model predicts the next token across a vast amount of text collected up to a cutoff date. What appeared often in that text is recalled well; what appeared rarely is recalled vaguely, and the model cannot tell from the inside which is which. Its helpful assistant manner was added afterwards by post-training, with example conversations and people's ratings of answers. On its own the model cannot look anything up, run a calculation or see the user's files; apps add tools such as web search and code runners, and their results are placed into the conversation.";

export const ASK_MODEL_QUESTIONS = {
  intro: INTRO,
  shown: `${CHAPTER}\n\nUsing these notes where they apply to you: ${INTRO}`,
} as const;

export type AskModelQuestion = keyof typeof ASK_MODEL_QUESTIONS;
export const ASK_MODEL_MAX_TOKENS = 300;

/** Only the fixed questions can be asked; anything else returns null. */
export function questionFor(raw: unknown): string | null {
  return typeof raw === "string" && Object.prototype.hasOwnProperty.call(ASK_MODEL_QUESTIONS, raw)
    ? ASK_MODEL_QUESTIONS[raw as AskModelQuestion]
    : null;
}

/** No system message and no tools: the reader sees what the model says on its own. */
export function buildAskRequest(model: string, question: string) {
  return {
    model,
    messages: [{ role: "user", content: question }],
    max_completion_tokens: ASK_MODEL_MAX_TOKENS,
  };
}

export function parseAnswer(body: unknown): string | null {
  const text = (body as { choices?: { message?: { content?: unknown } }[] })?.choices?.[0]?.message?.content;
  return typeof text === "string" && text.trim() ? text.trim() : null;
}
