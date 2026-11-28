import { describe, expect, it } from "vitest";
import { enArticleTwinLinksActive, localizeTripHref } from "@/lib/i18n";

describe("enArticleTwinLinksActive", () => {
  it("is off through 2026-12-24 UTC and on from 2026-12-25 UTC", () => {
    expect(enArticleTwinLinksActive(new Date("2026-12-24T23:59:59Z"))).toBe(false);
    expect(enArticleTwinLinksActive(new Date("2026-12-25T00:00:00Z"))).toBe(true);
  });
});

describe("localizeTripHref", () => {
  const map = { "7-days-bali": "7-hari-bali" };
  it("rewrites relative and absolute EN trip links with a live twin", () => {
    expect(localizeTripHref("/trips/7-days-bali", map)).toBe("/id/trips/7-hari-bali");
    expect(localizeTripHref("/trips/7-days-bali#day-2", map)).toBe("/id/trips/7-hari-bali#day-2");
    expect(localizeTripHref("https://exploreindonesia.ai/trips/7-days-bali", map)).toBe(
      "https://exploreindonesia.ai/id/trips/7-hari-bali",
    );
  });
  it("leaves other links unchanged", () => {
    expect(localizeTripHref("/trips/no-twin", map)).toBe("/trips/no-twin");
    expect(localizeTripHref("/visa-guide", map)).toBe("/visa-guide");
    expect(localizeTripHref("https://example.com/trips/7-days-bali", map)).toBe(
      "https://example.com/trips/7-days-bali",
    );
    expect(localizeTripHref("/trips/7-days-bali", undefined)).toBe("/trips/7-days-bali");
  });
});
