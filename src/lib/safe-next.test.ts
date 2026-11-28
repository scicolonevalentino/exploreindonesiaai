import { describe, expect, it } from "vitest";
import { safeNext } from "@/lib/safe-next";

describe("safeNext", () => {
  it("keeps same-origin paths", () => {
    expect(safeNext("/account")).toBe("/account");
    expect(safeNext("/trips/bali?x=1#y")).toBe("/trips/bali?x=1#y");
    expect(safeNext("/id/trips/a")).toBe("/id/trips/a");
  });
  it.each([
    "//evil.example",
    "/\\evil.example",
    "/\\/evil.example",
    "javascript:alert(1)",
    "https://evil.example/",
    "evil.example",
    "/foo\nbar",
    "/\tfoo",
    "",
  ])("rejects %j", (v) => {
    expect(safeNext(v)).toBe("/account");
  });
  it("rejects non-strings and honours custom fallback", () => {
    expect(safeNext(undefined)).toBe("/account");
    expect(safeNext(42, "/")).toBe("/");
  });
});
