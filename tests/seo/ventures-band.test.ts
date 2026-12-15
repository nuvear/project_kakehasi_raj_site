import { describe, expect, test } from "vitest";
import { formatDateRange } from "../../apps/web/lib/date-format";
import {
  isCurrentVenture,
  ventureBandEyebrow,
  ventureStatusLabel,
} from "../../apps/web/lib/venture-band";

describe("venture band status", () => {
  test("treats a missing end date as current", () => {
    expect(isCurrentVenture(null)).toBe(true);
    expect(isCurrentVenture(undefined)).toBe(true);
    expect(isCurrentVenture("2020-02")).toBe(false);
    expect(ventureStatusLabel(null, "en")).toBe("Current");
    expect(ventureStatusLabel("2020-02", "ja")).toBe("以前");
  });

  test("matches operator roles and dates on the home eyebrow", () => {
    expect(
      ventureBandEyebrow({
        locale: "en",
        role: "Founder & Director",
        endDate: null,
        period: formatDateRange("2025-10", null, "en"),
      }),
    ).toBe("Current · Founder & Director · Oct 2025 to Present");

    expect(
      ventureBandEyebrow({
        locale: "en",
        role: "Founder & CEO",
        endDate: null,
        period: formatDateRange("2026-08", null, "en"),
      }),
    ).toBe("Current · Founder & CEO · Aug 2026 to Present");

    expect(
      ventureBandEyebrow({
        locale: "en",
        role: "Founder & Chief Innovation Officer",
        endDate: "2017-08",
        period: formatDateRange("2013-09", "2017-08", "en"),
      }),
    ).toBe("Earlier · Founder & Chief Innovation Officer · Sep 2013 to Aug 2017");

    expect(
      ventureBandEyebrow({
        locale: "ja",
        role: "Founder & Director",
        endDate: null,
        period: formatDateRange("2025-10", null, "ja"),
      }),
    ).toBe("現在 · Founder & Director · 2025年10月〜現在");
  });
});
