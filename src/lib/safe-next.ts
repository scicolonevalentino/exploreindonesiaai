// Validates a post-login `next` target so it can only point back into this
// site. Anything else (absolute URLs, protocol-relative "//host", "/\host"
// which browsers treat like "//host", schemes such as javascript:, control
// characters) falls back to a known-safe path.
export function safeNext(value: unknown, fallback = "/account"): string {
  if (typeof value !== "string" || value.length === 0 || value.length > 2048) return fallback;
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.includes("\\")) return fallback;
  // Final check: resolving against a dummy origin must stay on that origin.
  try {
    const u = new URL(value, "https://same-origin.invalid");
    if (u.origin !== "https://same-origin.invalid") return fallback;
  } catch {
    return fallback;
  }
  return value;
}
