// Inbound link for the 2026-12-14 article (6-days-nias-island-bawomataluo-lagundri-bay),
// appended to the guide things-to-do-in-sumatra (not under any experiment).
//
//   node scripts/patch-inbound-link-2026-12-14.mjs           # dry run
//   node scripts/patch-inbound-link-2026-12-14.mjs --commit
//
// Same pattern as patch-inbound-links-2026-09-25.mjs: one normal block appended
// to the end of the body, rewritten as the whole array (never a _key selector),
// read back after the write. Idempotent: skipped if the href is already there.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const env = Object.fromEntries(
  readFileSync(join(root, ".env.local"), "utf8")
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
const TOKEN = env.SANITY_API_WRITE_TOKEN;
const BASE = "https://u4ah1ore.api.sanity.io/v2024-01-01/data";
const COMMIT = process.argv.includes("--commit");
const DOC = "guide-sumatra-things-to-do-in-sumatra";
const HREF = "/trips/6-days-nias-island-bawomataluo-lagundri-bay";
const ID = "nia-inb";
const SPANS = [
  "For traditional villages and surf on one island, our ",
  "6-day Nias Island itinerary",
  " flies in from Medan and pairs the stone-jumping village of Bawomataluo with Lagundri Bay, so it can follow a Lake Toba loop.",
];

async function read() {
  const q = encodeURIComponent(`*[_id=="${DOC}"][0]{body}`);
  const r = await fetch(`${BASE}/query/production?query=${q}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return (await r.json()).result;
}

const doc = await read();
const has = (b) => JSON.stringify(b).includes(`"href":"${HREF}"`);
if (has(doc.body)) {
  console.log("already linked, nothing to do");
  process.exit(0);
}
const block = {
  _key: `${ID}-1`,
  _type: "block",
  style: "normal",
  markDefs: [{ _key: `${ID}-m`, _type: "externalLink", href: HREF, blank: false }],
  children: SPANS.map((text, i) => ({
    _key: `${ID}-s${i + 1}`,
    _type: "span",
    marks: i === 1 ? [`${ID}-m`] : [],
    text,
  })),
};
const body = [...doc.body, block];
console.log(`body ${doc.body.length} -> ${body.length} blocks`);
if (!COMMIT) {
  console.log("dry run");
  process.exit(0);
}
const r = await fetch(`${BASE}/mutate/production`, {
  method: "POST",
  headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations: [{ patch: { id: DOC, set: { body } } }] }),
});
console.log("mutate", r.status);
const after = await read();
if (!has(after.body) || after.body.length !== body.length) {
  console.error("VERIFY FAILED");
  process.exit(1);
}
console.log("verified:", after.body.length, "blocks, link present");
