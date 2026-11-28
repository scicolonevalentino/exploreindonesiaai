import { describe, expect, it } from "vitest";
import { pretripPerRoute, shouldLoadPretrip } from "@/lib/pretrip-rule";

const before = new Date("2026-12-24T23:59:59Z");
const after = new Date("2026-12-25T00:00:00Z");

describe("pretrip date switch", () => {
  it("switches at 2026-12-25 UTC", () => {
    expect(pretripPerRoute(before)).toBe(false);
    expect(pretripPerRoute(after)).toBe(true);
  });

  it("before the switch: only the landing page counts, EN only", () => {
    expect(shouldLoadPretrip("/trips/a", "/trips/a", before)).toBe(true);
    expect(shouldLoadPretrip("/trips/b", "/", before)).toBe(false);
    expect(shouldLoadPretrip("/", "/trips/a", before)).toBe(true);
    expect(shouldLoadPretrip("/id/trips/a", "/id/trips/a", before)).toBe(false);
  });

  it("after the switch: per route, EN and ID", () => {
    expect(shouldLoadPretrip("/trips/b", "/", after)).toBe(true);
    expect(shouldLoadPretrip("/id/trips/a", "/", after)).toBe(true);
    expect(shouldLoadPretrip("/", "/trips/a", after)).toBe(false);
  });
});
