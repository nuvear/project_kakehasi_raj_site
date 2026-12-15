import fs from "fs";
import path from "path";
import { describe, expect, test } from "vitest";
import { RR_ENGLISH_ONLY_ROUTES, RR_MARKDOWN_ROUTES, RR_PAGE_ROUTES } from "../../apps/web/lib/rr-routes";
import { getMarketingSitemapEntries } from "../../apps/web/lib/marketing-sitemap";

const root = path.resolve(__dirname, "../..");
const content = JSON.parse(
  fs.readFileSync(path.join(root, "apps/web/rr-content/en.json"), "utf-8"),
) as { pages: Record<string, { html: string; title?: string }>; shell: { before: string; after: string } };

describe("English pages in the new theme", () => {
  test("every imported page has a title and only site links that resolve", () => {
    const known = new Set([...RR_PAGE_ROUTES, ...RR_MARKDOWN_ROUTES]);
    for (const [route, page] of Object.entries(content.pages)) {
      expect(page.title, route).toBeTruthy();
      expect(page.html, route).not.toMatch(/href="[^"/#:][^"]*\.html/);
      for (const [, href] of page.html.matchAll(/href="(\/en[^"#]*)/g)) {
        expect(known.has(href), `${route} links to ${href}`).toBe(true);
      }
    }
  });

  test("never names the retired preview state", () => {
    for (const [route, page] of Object.entries(content.pages)) {
      expect(page.html, route).not.toContain("Preview:");
    }
  });

  test("Japan figure has no 'from zero' claim", () => {
    for (const [route, page] of Object.entries(content.pages)) {
      expect(page.html, route).not.toMatch(/€0\s*(→|to)\s*€?20M/);
    }
  });

  test("the shell splits around <main>", () => {
    expect(content.shell.before).toContain("<header>");
    expect(content.shell.after).toContain("<footer>");
  });

  test("English-only pages are in the sitemap without a Japanese alternate", async () => {
    const entries = await getMarketingSitemapEntries();
    for (const route of RR_ENGLISH_ONLY_ROUTES) {
      const entry = entries.find((e) => e.url === `https://www.rajagobalan.com${route}`);
      expect(entry, route).toBeTruthy();
      expect(entry?.alternates?.languages).not.toHaveProperty("ja");
    }
  });
});

describe("client confidentiality", () => {
  test("the Minervia role names its clients only generically", () => {
    for (const locale of ["en", "ja"]) {
      const text = fs.readFileSync(
        path.join(root, `content/experience/minervia-partners/${locale}.md`),
        "utf-8",
      );
      expect(text).toMatch(locale === "en" ? /two SAP partners in Japan/ : /日本のSAPパートナー2社/);
    }
  });
});

describe("English credentials page", () => {
  test("lists the MIT agentic AI program and omits EGN and SEP Flex", () => {
    for (const route of ["/en", "/en/credentials"]) {
      const html = content.pages[route].html;
      expect(html, route).toContain("Implementing Agentic AI: Building Your Organizational Playbook Program");
      expect(html, route).not.toContain("EGN");
      expect(html, route).not.toContain("Executive Program – Flex");
    }
  });
});
