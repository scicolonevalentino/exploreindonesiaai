// Flags top pages whose daily impressions collapsed, the sign a page dropped
// out of Google, and asks URL Inspection why.
//
//   node scripts/gsc-index-watch.mjs                      # latest data
//   node scripts/gsc-index-watch.mjs --end 2026-11-27     # replay an older window
//   node scripts/gsc-index-watch.mjs --json out.json      # also dump the raw rows
//
// Exit codes: 0 nothing flagged, 2 at least one page flagged, 1 error.
// AUTH is the same as scripts/gsc-insights.mjs (Application Default Credentials).

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const TOP_PAGES = 20;
const TOP_WINDOW = 28;
const RECENT = 3;
const BEFORE = 7;
const MIN_BEFORE = 20; // impressions a day; below this a drop is noise
const DROP_RATIO = 0.1;

function envFromFile() {
  try {
    const raw = readFileSync(join(root, ".env.local"), "utf8");
    return Object.fromEntries(
      raw
        .split("\n")
        .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
        .map((l) => {
          const i = l.indexOf("=");
          return [
            l.slice(0, i).trim(),
            l
              .slice(i + 1)
              .trim()
              .replace(/^["']|["']$/g, ""),
          ];
        }),
    );
  } catch {
    return {};
  }
}

const env = { ...envFromFile(), ...process.env };
const SITE = env.GSC_SITE_URL;
const QUOTA_PROJECT = env.GSC_QUOTA_PROJECT;

if (!SITE || !QUOTA_PROJECT) {
  console.error("Missing GSC_SITE_URL / GSC_QUOTA_PROJECT (see .env.local).");
  process.exit(1);
}

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? undefined : process.argv[i + 1];
};

const shift = (date, days) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

let TOKEN;
function token() {
  if (TOKEN) return TOKEN;
  try {
    TOKEN = execFileSync("gcloud", ["auth", "application-default", "print-access-token"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      // gcloud breaks on the system Python 3.9; python3.11 is on PATH here.
      env: { CLOUDSDK_PYTHON: "python3.11", ...process.env },
    }).trim();
  } catch {
    console.error(
      "Could not mint an access token. Run:\n" +
        "  gcloud auth application-default login \\\n" +
        "    --scopes=https://www.googleapis.com/auth/webmasters.readonly,https://www.googleapis.com/auth/cloud-platform",
    );
    process.exit(1);
  }
  return TOKEN;
}

async function post(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token()}`,
      "x-goog-user-project": QUOTA_PROJECT,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (json.error) throw new Error(`GSC ${json.error.code}: ${json.error.message}`);
  return json;
}

const query = async (body) =>
  (
    await post(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
      { dataState: "all", ...body },
    )
  ).rows ?? [];

const inspect = async (inspectionUrl) => {
  const json = await post("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    inspectionUrl,
    siteUrl: SITE,
  });
  const r = json.inspectionResult?.indexStatusResult ?? {};
  return {
    coverageState: r.coverageState ?? "unknown",
    lastCrawlTime: r.lastCrawlTime ?? "never",
    crawledAs: r.crawledAs ?? "unknown",
  };
};

const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

async function main() {
  const asked = arg("end") ?? new Date().toISOString().slice(0, 10);
  // Last day Search Console has anything at all for the site.
  const siteDays = await query({
    startDate: shift(asked, -13),
    endDate: asked,
    dimensions: ["date"],
  });
  const end = siteDays
    .map((r) => r.keys[0])
    .sort()
    .at(-1);
  if (!end) throw new Error(`No Search Console data in the 14 days up to ${asked}`);

  const top = (
    await query({
      startDate: shift(end, -(TOP_WINDOW - 1)),
      endDate: end,
      dimensions: ["page"],
      rowLimit: 1000,
    })
  )
    .filter((r) => !r.keys[0].includes("#"))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, TOP_PAGES);

  // A day with no impressions has no row, so fill the calendar with zeros.
  const calendar = Array.from({ length: 14 }, (_, i) => shift(end, i - 13));
  const pages = [];
  for (const r of top) {
    const page = r.keys[0];
    const rows = await query({
      startDate: calendar[0],
      endDate: end,
      dimensions: ["date"],
      dimensionFilterGroups: [
        { filters: [{ dimension: "page", operator: "equals", expression: page }] },
      ],
    });
    const byDay = new Map(rows.map((x) => [x.keys[0], x.impressions]));
    const daily = calendar.map((date) => ({ date, impressions: byDay.get(date) ?? 0 }));
    const values = daily.map((d) => d.impressions);
    const before = mean(values.slice(-(RECENT + BEFORE), -RECENT));
    const recent = mean(values.slice(-RECENT));
    const flagged = before >= MIN_BEFORE && recent < before * DROP_RATIO;
    pages.push({ page, before, recent, flagged, daily });
  }

  for (const p of pages.filter((x) => x.flagged)) p.inspection = await inspect(p.page);

  console.log(`Data up to ${end}. Top ${pages.length} pages by clicks over ${TOP_WINDOW} days.\n`);
  console.log(`${"page".padEnd(70)} ${"avg 7d".padStart(8)} ${"avg 3d".padStart(8)}  status`);
  for (const p of pages) {
    const status = p.flagged
      ? `DROPPED: ${p.inspection.coverageState} (last crawl ${p.inspection.lastCrawlTime}, ${p.inspection.crawledAs})`
      : "ok";
    console.log(
      `${new URL(p.page).pathname.padEnd(70)} ${p.before.toFixed(1).padStart(8)} ${p.recent.toFixed(1).padStart(8)}  ${status}`,
    );
  }

  const out = arg("json");
  if (out) writeFileSync(out, JSON.stringify({ end, pages }, null, 2));
  process.exitCode = pages.some((p) => p.flagged) ? 2 : 0;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
