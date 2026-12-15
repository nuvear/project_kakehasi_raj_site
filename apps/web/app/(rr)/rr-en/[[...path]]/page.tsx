import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarkdownArticle from "@/components/MarkdownArticle";
import { getLegalCopy } from "@/lib/legal-pages";
import { getRRContent, rrRoute } from "@/lib/rr-pages";
import fs from "fs";
import path from "path";

interface PageProps {
  params: Promise<{ path?: string[] }>;
}

const ORIGIN = "https://www.rajagobalan.com";
const GUIDE_FULL = "/en/insights/enterprise-ai-reference-guide/full";

interface MarkdownPage {
  title: string;
  summary: string;
  crumb: string;
  crumbs: Array<[string, string]>;
  body: string;
  ja: string | null;
}

function readGuide(): string {
  const candidates = [
    process.env.KAKEHASHI_CONTENT_DIR,
    path.join(process.cwd(), "content"),
    path.join(process.cwd(), "../../content"),
  ].filter(Boolean) as string[];
  for (const dir of candidates) {
    const file = path.join(dir, "insights/enterprise-ai-reference-guide/en.md");
    if (fs.existsSync(file)) return fs.readFileSync(file, "utf-8");
  }
  return "";
}

function markdownPage(route: string): MarkdownPage | null {
  if (route === "/en/privacy" || route === "/en/terms") {
    const key = route === "/en/privacy" ? "privacy" : "terms";
    const copy = getLegalCopy(key, "en");
    return {
      title: copy.title,
      summary: `${copy.summary} ${copy.updated}.`,
      crumb: copy.title,
      crumbs: [],
      body: copy.body,
      ja: `/ja/${key}`,
    };
  }
  if (route === GUIDE_FULL) {
    const body = readGuide().replace(/^#\s+[^\n]*\n/m, "");
    if (!body) return null;
    return {
      title: "Enterprise AI Reference Guide: full text",
      summary: "The complete long-form manual behind Atlas, all 21 parts.",
      crumb: "Full text",
      crumbs: [
        ["/en/apps/atlas", "Atlas"],
        ["/en/insights/enterprise-ai-reference-guide", "Reference Guide"],
      ],
      body,
      ja: null,
    };
  }
  return null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const route = rrRoute((await params).path);
  const page = getRRContent().pages[route];
  const md = page ? null : markdownPage(route);
  if (!page && !md) return {};
  const title = page?.title ?? `${md!.title} · Rajkumar Rajagobalan`;
  const description = page?.description ?? md!.summary;
  const ja = page ? page.ja : md!.ja;
  return {
    title,
    description,
    alternates: {
      canonical: `${ORIGIN}${route}`,
      languages: ja ? { en: `${ORIGIN}${route}`, ja: `${ORIGIN}${ja}` } : { en: `${ORIGIN}${route}` },
    },
    openGraph: {
      type: page?.ogType === "profile" ? "profile" : "website",
      title: page?.ogTitle ?? title,
      description: page?.ogDescription ?? description,
      url: `${ORIGIN}${route}`,
      images: [{ url: `${ORIGIN}/rr/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RREnglishPage({ params }: PageProps) {
  const route = rrRoute((await params).path);
  const content = getRRContent();
  const page = content.pages[route];

  if (page) {
    return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: page.html }} />;
  }

  const md = markdownPage(route);
  if (!md) notFound();

  const crumbs = [["/en", "Home"], ...md.crumbs]
    .map(([href, label]) => `<a href="${href}">${label}</a><span aria-hidden="true">/</span>`)
    .join("");
  const head = `<div class="phead">${content.shell.bridge}<div class="wrap"><div><nav class="crumb" aria-label="Breadcrumb">${crumbs}<span>${md.crumb}</span></nav><h1>${md.title}</h1><p class="sub">${md.summary}</p></div></div></div>`;

  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content.shell.before }} />
      <main id="main">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: head }} />
        <section>
          <div className="wrap sdoc">
            <article className="art rr-md">
              <MarkdownArticle content={md.body} />
            </article>
          </div>
        </section>
      </main>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content.shell.after }} />
    </>
  );
}
