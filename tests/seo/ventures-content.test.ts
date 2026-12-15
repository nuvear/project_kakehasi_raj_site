import fs from "fs";
import path from "path";
import * as yaml from "js-yaml";
import { describe, expect, test } from "vitest";

const contentRoot = path.join(__dirname, "../../content/ventures");

function loadEntity(slug: string) {
  const raw = fs.readFileSync(
    path.join(contentRoot, slug, "entity.yaml"),
    "utf-8",
  );
  return yaml.load(raw) as Record<string, unknown>;
}

function loadLocale(slug: string, locale: "en" | "ja") {
  const raw = fs.readFileSync(
    path.join(contentRoot, slug, `${locale}.md`),
    "utf-8",
  );
  const parts = raw.split("---");
  const frontmatter = (yaml.load(parts[1]) || {}) as Record<string, unknown>;
  return { frontmatter, body: parts.slice(2).join("---") };
}

describe("venture content matches LinkedIn facts", () => {
  test("Nuvear is a current venture with Founder & Director since October 2025", () => {
    const entity = loadEntity("nuvear");
    const en = loadLocale("nuvear", "en");
    const ja = loadLocale("nuvear", "ja");

    expect(entity.company_name).toBe("Nuvear");
    expect(entity.role).toBe("Founder & Director");
    expect(entity.start_date).toBe("2025-10");
    expect(entity.end_date).toBeNull();
    expect(String(en.frontmatter.summary)).toContain("digital twin of the individual");
    expect(String(ja.frontmatter.summary)).toContain("デジタルツイン");
    expect(en.body).toContain("What might this change mean for my health?");
    expect(ja.body).toContain("この変化は自分の健康にどう影響するか");
  });

  test("Innuir is a current venture with Founder & CEO since August 2026", () => {
    const entity = loadEntity("innuir");
    const en = loadLocale("innuir", "en");
    const ja = loadLocale("innuir", "ja");

    expect(entity.company_name).toBe("Innuir");
    expect(entity.role).toBe("Founder & CEO");
    expect(entity.start_date).toBe("2026-08");
    expect(entity.end_date).toBeNull();
    expect(String(en.frontmatter.summary)).toContain("personal AI health assistant");
    expect(String(ja.frontmatter.summary)).toContain("パーソナルAIヘルスアシスタント");
    expect(en.body).toContain("Founded in March 2026 in Singapore");
    expect(en.body).not.toMatch(/HealthKit|patent filing are in progress/i);
    expect(ja.body).toContain("2026年3月にシンガポールで設立");
  });

  test("Aagnaa is an earlier IoT/AR retail analytics venture", () => {
    const entity = loadEntity("aagnaa");
    const en = loadLocale("aagnaa", "en");
    const ja = loadLocale("aagnaa", "ja");

    expect(entity.role).toBe("Founder & Chief Innovation Officer");
    expect(entity.start_date).toBe("2013-09");
    expect(entity.end_date).toBe("2017-08");
    expect(String(en.frontmatter.summary)).toContain("IoT, augmented reality and retail analytics");
    expect(String(ja.frontmatter.summary)).toMatch(/^IoT、AR、小売分析/);
    expect(en.body).toContain("$700K in angel funding");
    expect(en.body).not.toMatch(/mobile banking|SaaS integrations|cloud integration/i);
    expect(ja.body).not.toMatch(/モバイルバンキング|SaaS/);
  });
});
