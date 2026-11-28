// Pre-publish link-health gate.
//
// GET  /api/public/link-health        → 200 {ok:true, ...}  or  422 {ok:false, errors, summary}
// POST /api/public/link-health/check  → same, but designed to be called from a
//                                       Sanity Studio "publish" document action
//                                       to block publish on errors.
//
// This endpoint is the runtime counterpart to the CI workflow
// `.github/workflows/link-health.yml`. CI is the authoritative gate (it runs on
// every PR and on every Sanity webhook); this endpoint exists so the Sanity
// Studio publish dialog can also call it synchronously.
//
// SECURITY: read-only. Caller must include header `x-link-health-token` matching
// `LINK_HEALTH_TOKEN` env var. Keeps the endpoint cheap to host and prevents
// random callers from triggering 400+ outbound fetches.
//
// NOTE on cold-start cost: the audit performs ~500 outbound HEAD/GET requests.
// On Workers that comfortably fits within sub-request limits, but the call
// takes 20–40s. If you wire this into a Studio action, show a spinner.

import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@sanity/client";
import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";

const sanity = createClient({
  // || (not ??) so an empty-string env var falls back to the default — see
  // the same note in src/lib/sanity.ts.
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "u4ah1ore",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || "2024-01-01",
  useCdn: false,
});

const PARTNER_DOMAINS = {
  klook: ["klook.com", "affiliate.klook.com"],
  viator: ["viator.com"],
  airalo: ["airalo.com", "airalo.tpx.lu", "tpx.lu"],
  "12go": ["12go.asia"],
  // Booking.com runs through the CJ Affiliate click servers (the deep link is a
  // CJ redirect whose ?url= points at booking.com), so those hosts are valid too.
  booking: [
    "booking.com",
    "jdoqocy.com",
    "tkqlhce.com",
    "kqzyfj.com",
    "dpbolvw.com",
    "anrdoezrs.net",
  ],
  agoda: ["agoda.com"],
};
const AFFILIATE_MARKERS = {
  klook: ["aff_adid", "aid="],
  viator: ["pid=", "mcid="],
  airalo: ["tpx.lu"],
  "12go": ["z="],
  // CJ-wrapped Booking.com deep link: the click URL carries our SID + the
  // encoded booking.com target.
  booking: ["url=", "sid=exploreindonesia"],
};
const BOT_SHIELDED_HOSTS = ["viator.com", "klook.com"];
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

function safeHost(u: string | undefined | null) {
  try {
    return new URL(u as string).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
function stripDomain(h: string) {
  return h.split(".").slice(-2).join(".");
}
function isBotShielded(h: string | null) {
  if (!h) return false;
  return BOT_SHIELDED_HOSTS.some((d) => h === d || h.endsWith("." + d));
}
function guessPartner(url: string) {
  const host = safeHost(url);
  if (!host) return null;
  for (const [p, doms] of Object.entries(PARTNER_DOMAINS)) {
    if (doms.some((d) => host === d || host.endsWith("." + d))) return p;
  }
  return null;
}
// Affiliate link shorteners (Travelpayouts' tpx.lu, used for both Klook and
// Airalo) exist precisely to redirect onto the merchant's own domain, and they
// append the affiliate params during that hop. So a domain change out of one is
// expected, not a misconfigured link.
const AFFILIATE_REDIRECTORS = ["tpx.lu"];
function isAffiliateRedirector(h: string | null) {
  return !!h && AFFILIATE_REDIRECTORS.includes(stripDomain(h));
}

// Hosts whose only purpose is to count and attribute an affiliate click. Every
// HTTP request to them is billed as a real click by the network (Travelpayouts
// in our case). Auditing them from CI on 2026-09-02 generated ~5.5k phantom
// clicks in five days and triggered a fraud-check email from Klook via
// Travelpayouts. The audit MUST NOT touch them — they 302 straight into the
// partner's own domain (klook.com, airalo.com), which is already covered by
// separate anchors in our content, so we lose no coverage by skipping them.
const BILLABLE_REDIRECTOR_HOSTS = ["tpx.lu", "emrldtp.cc", "tp.media"];
function isBillableRedirector(h: string | null) {
  if (!h) return false;
  return BILLABLE_REDIRECTOR_HOSTS.some((d) => h === d || h.endsWith("." + d));
}
function hasAffiliateMarker(url: string, partner: string | null) {
  // Partner names come from the CMS and are inconsistently cased ("Klook",
  // "klook", "Booking.com"), so match case-insensitively — otherwise the whole
  // check silently no-ops on every capitalised entry.
  const markers =
    partner && AFFILIATE_MARKERS[partner.toLowerCase() as keyof typeof AFFILIATE_MARKERS];
  if (!markers) return true;
  return markers.some((m) => url.includes(m));
}

type Link = {
  url: string | null;
  source: string;
  expectedPartner?: string | null;
  ref?: string;
  error?: string;
  articleId: string;
  articleTitle: string;
  slug: string;
  /** Live page the link sits on (/trips/<slug> or /id/trips/<slug>). */
  pageUrl: string;
  anchor?: string;
};

/** Site path of an article: Indonesian docs live under /id/trips. */
function articlePath(article: Record<string, unknown>): string {
  const slug = (article as { slug?: string }).slug ?? "";
  return (article as { language?: string }).language === "id"
    ? `/id/trips/${slug}`
    : `/trips/${slug}`;
}

function extractLinks(article: Record<string, unknown>): Link[] {
  const out: Link[] = [];
  const affMap = new Map<string, { affiliateUrl?: string; partner?: string }>();
  for (const a of (article.affiliateLinks as Array<Record<string, string>>) ?? []) {
    if (a.placeholderId) affMap.set(a.placeholderId, a);
    if (a._key) affMap.set(a._key, a);
    if (a.affiliateUrl) {
      out.push({
        url: a.affiliateUrl,
        source: "affiliateLinks",
        expectedPartner: a.partner,
        articleId: article._id as string,
        articleTitle: article.title as string,
        slug: (article as { slug?: string }).slug ?? "",
        pageUrl: articlePath(article),
        anchor: a.anchorText,
      });
    }
  }
  for (const block of (article.body as Array<Record<string, unknown>>) ?? []) {
    if (block._type !== "block") continue;
    for (const md of (block.markDefs as Array<Record<string, unknown>>) ?? []) {
      if (md._type === "externalLink" && md.href) {
        out.push({
          url: md.href as string,
          source: "body.externalLink",
          expectedPartner: guessPartner(md.href as string),
          articleId: article._id as string,
          articleTitle: article.title as string,
          slug: (article as { slug?: string }).slug ?? "",
          pageUrl: articlePath(article),
        });
      } else if (md._type === "affiliateLinkRef") {
        const ref =
          (md.placeholderId as string) ||
          ((md.affiliateRef as { _ref?: string })?._ref ?? "") ||
          (md.ref as string);
        const a = ref ? affMap.get(ref) : null;
        out.push({
          url: a?.affiliateUrl ?? null,
          source: "body.affiliateLinkRef",
          expectedPartner: a?.partner ?? null,
          ref,
          error: a?.affiliateUrl ? undefined : "unresolved-affiliateLinkRef",
          articleId: article._id as string,
          articleTitle: article.title as string,
          slug: (article as { slug?: string }).slug ?? "",
          pageUrl: articlePath(article),
        });
      }
    }
  }
  return out;
}

async function check(url: string) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": UA },
    });
    if ([400, 403, 405].includes(res.status)) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: ctrl.signal,
        headers: { "User-Agent": UA },
      });
    }
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      redirected: res.redirected,
    };
  } catch (err) {
    return { ok: false, status: 0, error: (err as Error).message };
  } finally {
    clearTimeout(t);
  }
}

async function pool<T, R>(
  items: T[],
  n: number,
  fn: (item: T, i: number) => Promise<R>,
): Promise<R[]> {
  const out = new Array<R>(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return out;
}

async function runAudit() {
  const articles = await sanity.fetch<Array<Record<string, unknown>>>(
    // English AND Indonesian docs: both are live pages carrying affiliate links.
    `*[_type == "article"]{_id, title, language, "slug": slug.current, affiliateLinks, body}`,
  );
  const all: Link[] = [];
  for (const a of articles) all.push(...extractLinks(a));

  const checked = await pool(all, 10, async (l) => {
    if (!l.url) {
      const c: {
        ok: boolean;
        status?: number;
        finalUrl?: string;
        redirected?: boolean;
        error?: string;
      } = { ok: false, error: l.error };
      return { ...l, check: c, flags: [l.error ?? "no-url"] };
    }
    // Never hit affiliate click-tracking hosts — each request is a billable
    // click. See BILLABLE_REDIRECTOR_HOSTS above.
    if (isBillableRedirector(safeHost(l.url))) {
      return {
        ...l,
        check: { ok: true, status: 0, finalUrl: l.url, redirected: false },
        flags: [] as string[],
      };
    }
    const r: {
      ok: boolean;
      status?: number;
      finalUrl?: string;
      redirected?: boolean;
      error?: string;
    } = await check(l.url);
    const flags: string[] = [];
    const finalHost = safeHost(r.finalUrl);
    if (!r.ok) {
      if ((r.status === 403 || r.status === 429) && isBotShielded(finalHost)) {
        flags.push(`bot-shield-${r.status}`);
      } else {
        flags.push(`http-${r.status || "err"}`);
      }
    }
    if (r.redirected) {
      const fromHost = safeHost(l.url);
      if (
        fromHost &&
        finalHost &&
        stripDomain(fromHost) !== stripDomain(finalHost) &&
        !isAffiliateRedirector(fromHost)
      ) {
        flags.push(`redirect-domain-change:${finalHost}`);
      }
    }
    // A shortlink (klook.tpx.lu/…) carries no affiliate params until AFTER the
    // redirect, so only flag when the marker is missing from BOTH the stored
    // URL and the resolved one.
    if (
      l.expectedPartner &&
      !hasAffiliateMarker(l.url, l.expectedPartner) &&
      !hasAffiliateMarker(r.finalUrl ?? "", l.expectedPartner)
    ) {
      flags.push("missing-affiliate-params");
    }
    return { ...l, check: r, flags };
  });

  const errors = checked.filter((c) =>
    c.flags.some(
      (f) =>
        (f.startsWith("http-") && !f.startsWith("http-403") && !f.startsWith("http-429")) ||
        f.startsWith("redirect-domain-change") ||
        f === "missing-affiliate-params" ||
        f === "unresolved-affiliateLinkRef",
    ),
  );
  const warnings = checked.filter((c) => c.flags.length && !errors.includes(c));

  return {
    ok: errors.length === 0,
    summary: {
      total: checked.length,
      errors: errors.length,
      warnings: warnings.length,
      articles: articles.length,
    },
    errors: errors.slice(0, 50).map((e) => ({
      article: e.articleTitle,
      slug: e.slug,
      pageUrl: e.pageUrl,
      anchor: e.anchor,
      source: e.source,
      url: e.url,
      finalUrl: e.check?.finalUrl,
      status: e.check?.status,
      flags: e.flags,
    })),
  };
}

function authorise(request: Request) {
  const expected = process.env.LINK_HEALTH_TOKEN;
  // Open only in local dev when no token is configured; closed everywhere else.
  if (!expected) return Boolean(import.meta.env.DEV);
  const got = request.headers.get("x-link-health-token") ?? "";
  const a = Buffer.from(got);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/public/link-health")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!authorise(request)) return new Response("Unauthorized", { status: 401 });
        const result = await runAudit();
        return new Response(JSON.stringify(result, null, 2), {
          status: result.ok ? 200 : 422,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
          },
        });
      },
      POST: async ({ request }) => {
        if (!authorise(request)) return new Response("Unauthorized", { status: 401 });
        const result = await runAudit();
        return new Response(JSON.stringify(result, null, 2), {
          status: result.ok ? 200 : 422,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
