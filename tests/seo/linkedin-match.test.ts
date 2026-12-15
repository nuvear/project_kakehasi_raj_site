import fs from "fs";
import path from "path";
import * as yaml from "js-yaml";
import { describe, expect, test } from "vitest";
import { getProfileCredentials } from "../../apps/web/lib/profile-credentials";

const contentRoot = path.join(__dirname, "../../content");

function loadEntity(rel: string) {
  const raw = fs.readFileSync(path.join(contentRoot, rel, "entity.yaml"), "utf-8");
  return yaml.load(raw) as Record<string, unknown>;
}

function loadLocale(rel: string, locale: "en" | "ja") {
  const raw = fs.readFileSync(path.join(contentRoot, rel, `${locale}.md`), "utf-8");
  const parts = raw.split("---");
  const frontmatter = (yaml.load(parts[1]) || {}) as Record<string, unknown>;
  return { frontmatter, body: parts.slice(2).join("---") };
}

describe("LinkedIn-match experience facts", () => {
  test("Minervia is an experience role, not a venture", () => {
    const entity = loadEntity("experience/minervia-partners");
    expect(entity.type).toBe("experience");
    expect(entity.canonical_slug).toBe("minervia-partners");
    expect(entity.role).toBe("AI Transformation Advisor");
    expect(entity.start_date).toBe("2026-09");
    expect(entity.end_date).toBeNull();
    expect((entity.company as { official_name: string }).official_name).toBe(
      "Minervia Partners",
    );
    expect(fs.existsSync(path.join(contentRoot, "ventures/minervia-partners"))).toBe(
      false,
    );
  });

  test("Capgemini APAC starts Jun 2021 and Japan country-head stays on its URL", () => {
    const apac = loadEntity("experience/capgemini-apac-delivery-gpo");
    const japan = loadEntity("experience/capgemini-japan");
    const japanEn = loadLocale("experience/capgemini-japan", "en");

    expect(apac.start_date).toBe("2021-06");
    expect(apac.end_date).toBe("2025-09");
    expect(japan.canonical_slug).toBe("capgemini-japan");
    expect(japan.role).toBe(
      "Director & Country Head, Digital Engineering and Manufacturing Services (Japan)",
    );
    expect(japan.start_date).toBe("2017-09");
    expect(japan.end_date).toBe("2021-06");
    expect((japan.company as { official_name: string }).official_name).toBe(
      "Capgemini Engineering",
    );
    expect(japanEn.body).not.toMatch(/agile product development squads/i);
  });

  test("HCL, Pfizer, Dassault, and Y.S names match LinkedIn", () => {
    const hcl = loadEntity("experience/hcl-eli-lilly-co-innovation-lab");
    const pfizer = loadEntity("experience/mahindra-satyam-pfizer-japan");
    const dassault = loadEntity("experience/dassault-systemes-delmia");
    const ys = loadEntity("experience/ys-inc-factory-automation");
    const pfizerEn = loadLocale("experience/mahindra-satyam-pfizer-japan", "en");
    const dassaultEn = loadLocale("experience/dassault-systemes-delmia", "en");
    const hclEn = loadLocale("experience/hcl-eli-lilly-co-innovation-lab", "en");

    expect((hcl.company as { official_name: string }).official_name).toBe("HCLTech");
    expect((pfizer.company as { official_name: string }).official_name).toBe(
      "Tech Mahindra (formerly Mahindra Satyam)",
    );
    expect(pfizer.role).toBe(
      "Portfolio Manager & Head of Application Management Services, Pfizer Japan",
    );
    expect((dassault.company as { official_name: string }).official_name).toBe(
      "Dassault Systèmes",
    );
    expect(dassault.role).toBe(
      "Senior Consultant, then Assistant Manager, Digital Manufacturing",
    );
    expect((ys.company as { official_name: string }).official_name).toBe("Y.S Inc.");
    expect(hclEn.body).toContain(
      "Partnered with Lilly R&D and business leaders to choose and prioritize use cases by business value.",
    );
    expect(pfizerEn.body).toContain("client's primary delivery leader");
    expect(dassaultEn.body).toContain("Makino Japan");
  });

  test("MBA dates match LinkedIn month precision", () => {
    const mba = loadEntity("education/anaheim-university-mba");
    expect(mba.start_date).toBe("2006-10");
    expect(mba.end_date).toBe("2008-03");
  });
});

describe("LinkedIn-match credentials", () => {
  test("credentials page lists eight rows, leads with MIT agentic AI, omits EGN and SEP Flex", () => {
    const { credentials } = getProfileCredentials("en");
    expect(credentials).toHaveLength(8);
    expect(credentials.map((item) => item.title)).toEqual([
      "Implementing Agentic AI: Building Your Organizational Playbook Program",
      "AWS Partner: Generative AI Essentials",
      "Chief Operating Officer Program",
      "No Code AI and Machine Learning: Building Data Science Solutions",
      "Designing and Building AI Products and Services",
      "Internet of Things (IoT) Design and Application",
      "BTA Certified Blockchain Solution Architect",
      "Data Science Associate",
    ]);
    expect(credentials.every((item) => Boolean(item.year))).toBe(true);
    expect(
      credentials.some((item) => /EGN|Singapore/i.test(`${item.title} ${item.issuer}`)),
    ).toBe(false);
  });
});
