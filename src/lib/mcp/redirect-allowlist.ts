// Which OAuth redirect_uris the MCP authorization server will accept.
//
// Dynamic Client Registration is open to anyone, so without a restriction a
// third party could register its own redirect_uri and phish an authorization
// code. We only hand codes to Claude's own hosts (claude.ai web/desktop
// callback, e.g. https://claude.ai/api/mcp/auth_callback) and to loopback
// addresses used by local desktop/CLI clients (e.g. Claude Code).

const HTTPS_HOSTS = new Set(["claude.ai", "claude.com"]);
const HTTPS_SUFFIXES = [".anthropic.com", ".claude.ai", ".claude.com"];
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function isAllowedRedirectUri(raw: string): boolean {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (u.username || u.password || u.hash) return false;
  const host = u.hostname.toLowerCase();
  if (u.protocol === "https:") {
    if (u.port) return false;
    return HTTPS_HOSTS.has(host) || HTTPS_SUFFIXES.some((s) => host.endsWith(s));
  }
  if (u.protocol === "http:") {
    // Loopback redirects may use any port (RFC 8252 §7.3).
    return LOOPBACK_HOSTS.has(host);
  }
  return false;
}

// Host shown to the user on the consent page ("code will be sent to ...").
export function redirectHost(raw: string): string {
  try {
    return new URL(raw).host;
  } catch {
    return raw;
  }
}
