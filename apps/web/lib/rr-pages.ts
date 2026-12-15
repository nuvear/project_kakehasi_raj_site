import fs from "fs";
import path from "path";

export interface RRPage {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ja: string | null;
  html: string;
}

interface RRContent {
  pages: Record<string, RRPage>;
  shell: { before: string; after: string; bridge: string };
}

let cache: RRContent | null = null;

/** English pages in the new theme, imported from the approved preview. */
export function getRRContent(): RRContent {
  if (cache) return cache;
  const candidates = [
    path.join(process.cwd(), "rr-content/en.json"),
    path.join(process.cwd(), "apps/web/rr-content/en.json"),
  ];
  const file = candidates.find((candidate) => fs.existsSync(candidate));
  if (!file) throw new Error("rr-content/en.json not found");
  cache = JSON.parse(fs.readFileSync(file, "utf-8")) as RRContent;
  return cache;
}

/** Path segments after /rr-en -> the public English route. */
export function rrRoute(segments: string[] | undefined): string {
  return segments && segments.length ? `/en/${segments.join("/")}` : "/en";
}
