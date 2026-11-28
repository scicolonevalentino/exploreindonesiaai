import { describe, expect, it } from "vitest";
import { isAllowedRedirectUri, redirectHost } from "@/lib/mcp/redirect-allowlist";

describe("isAllowedRedirectUri", () => {
  it.each([
    "https://claude.ai/api/mcp/auth_callback",
    "https://claude.com/api/mcp/auth_callback",
    "https://console.anthropic.com/oauth/callback",
    "http://localhost:33418/callback",
    "http://127.0.0.1:6274/oauth/callback",
    "http://localhost/callback",
  ])("allows %s", (u) => expect(isAllowedRedirectUri(u)).toBe(true));

  it.each([
    "https://evil.example/cb",
    "http://claude.ai/api/mcp/auth_callback",
    "https://claude.ai.evil.example/cb",
    "https://evilanthropic.com/cb",
    "https://claude.ai:8443/cb",
    "https://user@claude.ai/cb",
    "http://localhost.evil.example/cb",
    "http://10.0.0.1/cb",
    "javascript:alert(1)",
    "myapp://callback",
    "not a url",
  ])("rejects %s", (u) => expect(isAllowedRedirectUri(u)).toBe(false));
});

describe("redirectHost", () => {
  it("returns host with port", () => {
    expect(redirectHost("http://localhost:1234/cb")).toBe("localhost:1234");
    expect(redirectHost("https://claude.ai/api/mcp/auth_callback")).toBe("claude.ai");
  });
});
