// Minimal UI dictionary for the English / Indonesian site.
//
// English is the default and lives at the root (/trips/...). Indonesian lives
// under /id (/id/trips/...). Content itself comes from Sanity as separate
// `article` documents (`language: "id"`, `translationOf` -> English doc); this
// file only covers the chrome around it. English strings must match the
// pre-i18n copy exactly so English pages render unchanged.

export type Lang = "en" | "id";

export const SITE_URL = "https://exploreindonesia.ai";

/** Path of the trips listing for a language ("/trips" or "/id/trips"). */
export function tripsPath(lang: Lang): string {
  return lang === "id" ? "/id/trips" : "/trips";
}

/** Path of a single itinerary for a language. */
export function tripPath(lang: Lang, slug: string): string {
  return `${tripsPath(lang)}/${slug}`;
}

/** Home path for a language ("/" or "/id"). */
export function homePath(lang: Lang): string {
  return lang === "id" ? "/id" : "/";
}

/** BCP 47 tag used for JSON-LD inLanguage, dates and hreflang. */
export const LOCALE: Record<Lang, string> = { en: "en-GB", id: "id-ID" };

const EN = {
  allTrips: "← All trips",
  readingTimeAria: (m: number) => `Estimated reading time: ${m} minutes`,
  minUnit: " min",
  by: "By",
  lastUpdated: "Last updated",
  best: "Best:",
  practicalInfo: "Practical info",
  piBestTime: "Best time to visit",
  piGettingThere: "Getting there",
  piGettingAround: "Getting around",
  piVisa: "Visa & entry",
  piCurrency: "Currency & money tips",
  piSim: "SIM card / connectivity",
  fullVisaGuide: "Full Indonesia visa guide",
  seeCosts: "See typical Indonesia travel costs",
  beforeYouGo: "Before you go",
  sortPractical: "Sort the practical side",
  sortPracticalSub: "Entry rules and a realistic budget before you book this trip.",
  visaGuideLink: "Indonesia visa guide (eVOA, costs, entry rules) →",
  costsLink: "Indonesia travel costs (daily budgets by style) →",
  onThisPage: "On this page",
  tocAria: "Table of contents",
  shareAria: "Share this itinerary",
  shareTitle: "Share this itinerary",
  shareOn: (s: string) => `Share on ${s}`,
  copied: "Copied!",
  copyLink: "Copy link",
  goodToKnow: "Good to know",
  faqTitle: "Frequently asked questions",
  destGuidesAria: "Destination guides",
  goDeeper: "Go deeper",
  guidesTitle: (d: string) => `${d} guides`,
  guide: "Guide",
  relatedAria: "Related itineraries",
  keepExploring: "Keep exploring",
  relatedTitle: "Related itineraries",
  customizeTopLead: "Different dates, budget or pace?",
  customizeTopLink: "Adapt this itinerary to your trip in a minute →",
  customizeEndTitle: "Like this itinerary? Make it yours",
  customizeEndBody:
    "Open this route in our trip planner as a day-by-day plan with places to stay and things to book, then tap Edit to add your dates, budget and who is travelling.",
  customizeEndCta: "Customise this trip",
  breadcrumbHome: "Home",
  breadcrumbTrips: "Trips",
  switchLabel: "Language",
};

export type Dict = typeof EN;

const ID: Dict = {
  allTrips: "← Semua perjalanan",
  readingTimeAria: (m: number) => `Perkiraan waktu baca: ${m} menit`,
  minUnit: " menit",
  by: "Oleh",
  lastUpdated: "Terakhir diperbarui",
  best: "Terbaik:",
  practicalInfo: "Info praktis",
  piBestTime: "Waktu terbaik berkunjung",
  piGettingThere: "Cara ke sana",
  piGettingAround: "Transportasi lokal",
  piVisa: "Visa & masuk",
  piCurrency: "Uang & tips pembayaran",
  piSim: "Kartu SIM / internet",
  fullVisaGuide: "Panduan visa Indonesia (bahasa Inggris)",
  seeCosts: "Perkiraan biaya perjalanan (bahasa Inggris)",
  beforeYouGo: "Sebelum berangkat",
  sortPractical: "Siapkan hal-hal praktis",
  sortPracticalSub: "Aturan masuk dan anggaran yang realistis sebelum memesan perjalanan ini.",
  visaGuideLink: "Panduan visa Indonesia (bahasa Inggris) →",
  costsLink: "Biaya perjalanan di Indonesia (bahasa Inggris) →",
  onThisPage: "Di halaman ini",
  tocAria: "Daftar isi",
  shareAria: "Bagikan itinerary ini",
  shareTitle: "Bagikan itinerary ini",
  shareOn: (s: string) => `Bagikan ke ${s}`,
  copied: "Tersalin!",
  copyLink: "Salin tautan",
  goodToKnow: "Perlu diketahui",
  faqTitle: "Pertanyaan yang sering diajukan",
  destGuidesAria: "Panduan destinasi",
  goDeeper: "Lebih dalam",
  guidesTitle: (d: string) => `Panduan ${d}`,
  guide: "Panduan",
  relatedAria: "Itinerary terkait",
  keepExploring: "Jelajahi lagi",
  relatedTitle: "Itinerary terkait",
  customizeTopLead: "Tanggal, anggaran, atau tempo berbeda?",
  customizeTopLink: "Sesuaikan itinerary ini dengan perjalananmu dalam semenit →",
  customizeEndTitle: "Suka itinerary ini? Jadikan milikmu",
  customizeEndBody:
    "Buka rute ini di perencana perjalanan kami sebagai rencana harian lengkap dengan penginapan dan aktivitas yang bisa dipesan, lalu ketuk Edit untuk menambahkan tanggal, anggaran, dan siapa saja yang ikut.",
  customizeEndCta: "Sesuaikan perjalanan ini",
  breadcrumbHome: "Beranda",
  breadcrumbTrips: "Perjalanan",
  switchLabel: "Bahasa",
};

/** UI strings for a language. */
export function t(lang: Lang): Dict {
  return lang === "id" ? ID : EN;
}

/** Reading-time mood phrases (English keyed by vibe; Indonesian uses one pool). */
export const READING_MOODS_ID = ["Bacaan santai", "Baca pelan-pelan", "Bacaan yang enak"];

/**
 * hreflang alternates for an EN/ID page pair (absolute URLs, x-default -> EN).
 * Only call this when both pages exist; pages without a twin get none.
 */
export function hreflangLinks(enPath: string, idPath: string) {
  return [
    { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${enPath}` },
    { rel: "alternate", hrefLang: "id", href: `${SITE_URL}${idPath}` },
    { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${enPath}` },
  ];
}

/**
 * First UTC day on which English article pages (/trips/<slug>) may link to
 * their Indonesian twin (language switcher, hreflang id alternate, sitemap
 * alternates). Before this date English article HTML stays unchanged, so the
 * ID -> EN direction is one-way until then. Evaluated per request, so it
 * switches on without a deploy.
 */
export const EN_ARTICLE_TWIN_LINKS_FROM = "2026-12-25";

/** True once English article pages may reference their Indonesian twin. */
export function enArticleTwinLinksActive(now: Date = new Date()): boolean {
  return now.toISOString().slice(0, 10) >= EN_ARTICLE_TWIN_LINKS_FROM;
}

const TRIP_HREF_RE =
  /^(https?:\/\/(?:www\.)?exploreindonesia\.ai)?\/trips\/([^/?#]+)\/?([?#].*)?$/i;

/**
 * Rewrite an internal English itinerary link (`/trips/<en-slug>`, relative or
 * absolute) to its Indonesian twin (`/id/trips/<id-slug>`) when one is live.
 * Anything else, or an English slug without a live twin, is returned unchanged.
 */
export function localizeTripHref(href: string, idSlugByEnSlug?: Record<string, string>): string {
  if (!href || !idSlugByEnSlug) return href;
  const m = TRIP_HREF_RE.exec(href);
  if (!m) return href;
  const idSlug = idSlugByEnSlug[m[2]];
  if (!idSlug) return href;
  return `${m[1] ?? ""}${tripPath("id", idSlug)}${m[3] ?? ""}`;
}
