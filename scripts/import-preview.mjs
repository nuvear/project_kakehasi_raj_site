#!/usr/bin/env node
/**
 * Imports the approved English theme preview (repo nuvear/rajagobalan.com.claude.1,
 * built static HTML) into the live app as page fragments.
 *
 *   node scripts/import-preview.mjs <path-to-preview-checkout>
 *
 * Writes apps/web/rr-content/en.json (pages + a shell for Markdown pages),
 * apps/web/lib/rr-routes.ts (routes served by the new theme) and copies the
 * theme assets to apps/web/public/rr/. Japanese stays on the existing pages
 * until phase 3.
 */
import fs from "node:fs";
import path from "node:path";

const preview = path.resolve(process.argv[2] || "");
if (!process.argv[2] || !fs.existsSync(path.join(preview, "assets/site.css"))) {
  console.error("Usage: node scripts/import-preview.mjs <preview checkout>");
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const web = path.join(root, "apps/web");

/** Preview page -> live route. */
const PAGE_ROUTES = {
  "index.html": "/en",
  "credentials.html": "/en/credentials",
  "insights.html": "/en/insights",
  "agents.html": "/en/impact/agents",
  "ai-fluency.html": "/en/impact/ai-fluency",
  "tools/atlas.html": "/en/apps/atlas",
  "tools/reference-guide.html": "/en/insights/enterprise-ai-reference-guide",
};
for (const dir of ["experience", "education", "ventures", "insights"]) {
  for (const file of fs.readdirSync(path.join(preview, dir))) {
    if (!file.endsWith(".html")) continue;
    PAGE_ROUTES[`${dir}/${file}`] =
      file === "index.html" ? `/en/${dir}` : `/en/${dir}/${file.replace(/\.html$/, "")}`;
  }
}

/** Links to files that are not imported as pages. */
const LINK_ROUTES = {
  "tools/framework.html": "/en/apps/atlas",
  "tools/diary.html": "/diary",
  "ja/index.html": "/ja",
  "assets/site.css": "/rr/site.css",
  "assets/theme.js": "/rr/theme.js",
  "assets/book-art.jpg": "/rr/book-art.jpg",
  "og-image.png": "/rr/og-image.png",
  "raj-headshot.png": "/raj-headshot.png",
};

/** Markdown pages rendered inside the new theme's shell. */
const MARKDOWN_ROUTES = [
  "/en/privacy",
  "/en/terms",
  "/en/insights/enterprise-ai-reference-guide/full",
];

/** English routes that also exist in Japanese today. */
function hasJapanese(route) {
  const rest = route.replace(/^\/en/, "");
  return (
    rest === "" ||
    /^\/(experience|education|ventures)(\/|$)/.test(rest) ||
    ["/credentials", "/insights", "/apps/atlas", "/insights/enterprise-ai-reference-guide", "/privacy", "/terms"].includes(rest)
  );
}

function mapUrl(from, url) {
  if (/^(https?:|mailto:|tel:|#|data:|\/)/.test(url)) return url;
  const [rel, hash = ""] = url.split("#");
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(from), rel));
  let mapped = PAGE_ROUTES[target] ?? LINK_ROUTES[target];
  if (!mapped && target.startsWith("ja/")) mapped = "/ja";
  if (!mapped) throw new Error(`Unmapped link ${url} in ${from}`);
  return hash ? `${mapped}#${hash}` : mapped;
}

function rewrite(from, html) {
  return html.replace(/\b(href|src)="([^"]*)"/g, (m, attr, url) => `${attr}="${mapUrl(from, url)}"`);
}

function meta(head, re) {
  const m = head.match(re);
  return m ? m[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'") : undefined;
}

const pages = {};
let shell;
for (const [file, route] of Object.entries(PAGE_ROUTES)) {
  const html = fs.readFileSync(path.join(preview, file), "utf8");
  const head = html.slice(html.indexOf("<head>"), html.indexOf("</head>"));
  let body = html.slice(html.indexOf("<body>") + 6, html.lastIndexOf("</body>"));
  // JSON-LD moves from <head> into the page body.
  const jsonLd = (head.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join("\n");
  body = rewrite(file, body).replace(/\s*<script src="[^"]*theme\.js"><\/script>/g, "");
  // Same-site links stay relative so a tagged Cloud Run URL can be checked before release.
  body = body.replace(/https:\/\/www\.rajagobalan\.com\/(diary|using-ai-well)/g, "/$1");
  // Footer: add the book, 100 Days and the legal pages before the language link.
  body = body.replace(
    /(<nav aria-label="Footer">[\s\S]*?)(\n\s*<a href="\/ja" lang="ja">)/,
    '$1\n      <a href="/using-ai-well/">Using AI Well</a>\n      <a href="/100days">100 Days</a>\n      <a href="/en/privacy">Privacy</a>\n      <a href="/en/terms">Terms</a>$2',
  );
  if (file === "tools/reference-guide.html") {
    body = body.replace(
      /<p class="note">Preview:[^<]*<\/p>/,
      '<p class="note">Each part is condensed here. <a href="/en/insights/enterprise-ai-reference-guide/full">Read the full guide</a>.</p>',
    );
  }
  if (body.includes("Preview:")) console.warn(`Note: "Preview:" text left in ${file}`);
  pages[route] = {
    title: meta(head, /<title>([^<]*)<\/title>/),
    description: meta(head, /<meta name="description" content="([^"]*)"/),
    ogTitle: meta(head, /<meta property="og:title" content="([^"]*)"/),
    ogDescription: meta(head, /<meta property="og:description" content="([^"]*)"/),
    ogType: meta(head, /<meta property="og:type" content="([^"]*)"/),
    ja: hasJapanese(route) ? route.replace(/^\/en/, "/ja") : null,
    html: `${jsonLd}\n${body}`,
  };
  if (file === "credentials.html") {
    const clean = body.replace(/ aria-current="page"/g, "");
    shell = {
      before: clean.slice(0, clean.indexOf('<main id="main">')),
      after: clean.slice(clean.indexOf("</main>") + "</main>".length),
      bridge: (clean.match(/<svg class="gg"[\s\S]*?<\/svg>/) || [""])[0],
    };
  }
}

fs.mkdirSync(path.join(web, "rr-content"), { recursive: true });
fs.writeFileSync(path.join(web, "rr-content/en.json"), JSON.stringify({ pages, shell }, null, 1) + "\n");
fs.writeFileSync(
  path.join(web, "lib/rr-routes.ts"),
  `// Generated by scripts/import-preview.mjs. Do not edit by hand.
/** English routes served by the new theme (apps/web/rr-content/en.json). */
export const RR_PAGE_ROUTES: readonly string[] = ${JSON.stringify(Object.keys(pages).sort(), null, 2)};

/** English Markdown pages rendered inside the new theme's shell. */
export const RR_MARKDOWN_ROUTES: readonly string[] = ${JSON.stringify(MARKDOWN_ROUTES, null, 2)};

/** English-only routes: no Japanese page yet (phase 3). */
export const RR_ENGLISH_ONLY_ROUTES: readonly string[] = ${JSON.stringify(
    [...Object.keys(pages), ...MARKDOWN_ROUTES].filter((r) => !hasJapanese(r)).sort(),
    null,
    2,
  )};
`,
);
fs.mkdirSync(path.join(web, "public/rr"), { recursive: true });
for (const [src, dest] of [
  ["assets/site.css", "site.css"],
  ["assets/theme.js", "theme.js"],
  ["assets/book-art.jpg", "book-art.jpg"],
  ["og-image.png", "og-image.png"],
]) {
  fs.copyFileSync(path.join(preview, src), path.join(web, "public/rr", dest));
}
console.log(`Imported ${Object.keys(pages).length} pages.`);
