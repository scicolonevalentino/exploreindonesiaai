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

/** Language of a pathname: everything under /id is Indonesian. */
export function langFromPath(pathname: string): Lang {
  return pathname === "/id" || pathname.startsWith("/id/") ? "id" : "en";
}

// ── Taxonomy labels ───────────────────────────────────────────
// Indonesian labels keyed by the Sanity enum value. English labels stay in
// sanity-queries.ts.
export const TAXONOMY_ID: Record<string, string> = {
  bali: "Bali",
  bali_nearby_islands: "Bali & pulau sekitarnya",
  java: "Jawa",
  komodo_flores: "Komodo & Flores",
  lombok_gili: "Lombok & Gili",
  sumatra: "Sumatra",
  raja_ampat: "Raja Ampat",
  wild_indonesia: "Alam liar Indonesia",
  short_escape: "Liburan singkat (3 sampai 5 hari)",
  one_week: "Satu minggu (6 sampai 8 hari)",
  ten_days: "10 hari (9 sampai 11 hari)",
  two_weeks: "Dua minggu (12 sampai 16 hari)",
  three_weeks_plus: "Tiga minggu lebih (17 hari ke atas)",
  first_time_indonesia: "Pertama kali keliling",
  beach_islands: "Pantai & pulau",
  culture_temples: "Budaya & candi",
  adventure_volcanoes: "Petualangan & gunung api",
  wildlife_nature: "Satwa & alam",
  diving_snorkeling: "Diving & snorkeling",
  romantic_escape: "Liburan romantis",
  remote_offbeat: "Terpencil & anti-mainstream",
  solo_travellers: "Solo traveler",
  couples: "Pasangan",
  honeymooners: "Bulan madu",
  friends: "Bareng teman",
  families: "Keluarga",
  divers: "Penyelam",
  repeat_travellers: "Yang sudah sering liburan",
  relaxed: "Santai",
  balanced: "Seimbang",
  active: "Aktif",
  remote: "Terpencil",
};

/** Label of a taxonomy value in a language (falls back to the English label). */
export function labelForLang(
  list: ReadonlyArray<{ value: string; label: string }>,
  value: string | undefined | null,
  lang: Lang,
): string {
  if (!value) return "";
  if (lang === "id" && TAXONOMY_ID[value]) return TAXONOMY_ID[value];
  return list.find((l) => l.value === value)?.label ?? value;
}

/** Localised option list for filter dropdowns. */
export function optionsForLang(
  list: ReadonlyArray<{ value: string; label: string }>,
  lang: Lang,
): ReadonlyArray<{ value: string; label: string }> {
  if (lang === "en") return list;
  return list.map((o) => ({ value: o.value, label: labelForLang(list, o.value, lang) }));
}

/** Destination hub display name (slug uses hyphens, enum uses underscores). */
export function destinationName(slug: string, name: string, lang: Lang): string {
  if (lang !== "id") return name;
  return TAXONOMY_ID[slug.replace(/-/g, "_")] ?? name;
}

/** "95+" style count: rounded down to the nearest 5. */
export function roundedCount(n: number): number {
  return Math.max(0, Math.floor(n / 5) * 5);
}

/** Author display name on Indonesian pages. */
export function authorName(name: string, lang: Lang): string {
  if (lang === "id" && /^editorial team$/i.test(name.trim())) return "Tim Editorial";
  return name;
}

// ── Home page copy ────────────────────────────────────────────
const HOME_EN = {
  logoAria: "exploreindonesia.ai home",
  heroEyebrow: "AI itinerary planning, powered by real experiences",
  heroLead: "Have you planned your trip to ",
  heroHighlight1: "Indonesia",
  heroQ: "?",
  heroLine2Lead: "We make it ",
  heroHighlight2: "ready-to-book",
  heroSub1: "Paste an Indonesia itinerary from ChatGPT, a blog, or your own notes.",
  heroSub2a: "We turn it into a structured, day-by-day trip with",
  heroSub2b: " bookable stays, transfers, tours, and experiences.",
  howTitle: "How it works",
  steps: [
    {
      title: "Drop your plan",
      body: "Paste it in or drop in a Word, Excel or PDF file. No starting over. No long forms to fill out.",
    },
    {
      title: "We match it",
      body: "We match your itinerary with vetted experiences from trusted travel platforms and local operators.",
    },
    {
      title: "You book it",
      body: "Review your trip in one place, then choose the experiences you want to book.",
    },
  ],
  trustTitle: "We search across leading travel platforms",
  trustAria: "Trusted travel partner brands.",
  trustFoot: "Behind these names sit thousands of vetted local operators across Indonesia.",
  day: "day",
  days: "days",
  forTraveller: "for",
  cardWord: "Card",
  ofWord: "of",
  loadingInspiration: "Loading trip inspiration",
  inspirationOnWay: "Trip inspiration is on its way.",
  tryAgain: "Try again",
  seeAllTrips: "See all trips →",
  loadFailed: "We couldn't load our top trips right now. Browse the full collection instead.",
  emptyTrips:
    "New itineraries are being prepared. Check back soon, or explore everything we already have.",
  showingFew: (n: number) => `Showing ${n} of our newest trips, more on the way.`,
  marqueeAria: (n: number) => `${n} Indonesia trip itineraries.`,
  inspEyebrow: "Need inspiration?",
  inspTitle: "Browse curated Indonesia itineraries",
  inspSub: "Hand-picked routes across the archipelago. Start from one, make it yours.",
  exploreAll: "Explore all trips →",
  builderLoading: "Loading the trip builder…",
  builderAria: "Build your Indonesia trip",
  destEyebrow: "Browse by destination",
  destTitle: "Explore Indonesia, region by region",
  destP1:
    "ExploreIndonesia.ai publishes hand-picked, day-by-day itineraries across the whole archipelago: Bali, the Nusa and Gili islands, Java, Komodo and Flores, Lombok, Sumatra and Raja Ampat.",
  destP2:
    "From 5-day Bali escapes to month-long grand tours, every trip lays out the route, the best time to go, rough costs and bookable stays, transfers and tours.",
  destP2Mobile: "Every trip lays out the route, the best time to go, costs and bookable stays.",
  destP3: "Pick a destination to see every itinerary we have for it.",
};

export type HomeDict = typeof HOME_EN;

const HOME_ID: HomeDict = {
  logoAria: "Beranda exploreindonesia.ai",
  heroEyebrow: "Perencana itinerary AI, didukung pengalaman nyata",
  heroLead: "Sudah punya rencana liburan keliling ",
  heroHighlight1: "Indonesia",
  heroQ: "?",
  heroLine2Lead: "Kami bikin ",
  heroHighlight2: "siap dipesan",
  heroSub1: "Tempel itinerary dari ChatGPT, blog, atau catatanmu sendiri.",
  heroSub2a: "Kami ubah jadi rencana harian yang rapi, lengkap dengan",
  heroSub2b: " penginapan, transfer, tur, dan aktivitas yang bisa langsung dipesan.",
  howTitle: "Cara kerjanya",
  steps: [
    {
      title: "Masukkan rencanamu",
      body: "Tempel teksnya atau unggah file Word, Excel, atau PDF. Tidak perlu mulai dari nol, tanpa formulir panjang.",
    },
    {
      title: "Kami cocokkan",
      body: "Itinerary kamu kami cocokkan dengan aktivitas terkurasi dari platform perjalanan tepercaya dan operator lokal.",
    },
    {
      title: "Kamu tinggal pesan",
      body: "Cek seluruh perjalananmu di satu tempat, lalu pilih aktivitas yang mau kamu pesan.",
    },
  ],
  trustTitle: "Kami mencari di platform perjalanan terkemuka",
  trustAria: "Merek mitra perjalanan tepercaya.",
  trustFoot: "Di balik nama-nama ini ada ribuan operator lokal terkurasi di seluruh Indonesia.",
  day: "hari",
  days: "hari",
  forTraveller: "untuk",
  cardWord: "Kartu",
  ofWord: "dari",
  loadingInspiration: "Memuat inspirasi perjalanan",
  inspirationOnWay: "Inspirasi perjalanan segera hadir.",
  tryAgain: "Coba lagi",
  seeAllTrips: "Lihat semua perjalanan →",
  loadFailed: "Perjalanan pilihan belum bisa dimuat. Lihat seluruh koleksi kami saja.",
  emptyTrips: "Itinerary baru sedang kami siapkan. Cek lagi nanti, atau jelajahi yang sudah ada.",
  showingFew: (n: number) => `Menampilkan ${n} perjalanan terbaru kami, yang lain menyusul.`,
  marqueeAria: (n: number) => `${n} itinerary perjalanan di Indonesia.`,
  inspEyebrow: "Butuh inspirasi?",
  inspTitle: "Itinerary pilihan keliling Indonesia",
  inspSub: "Rute pilihan di seluruh Nusantara. Mulai dari salah satunya, lalu sesuaikan.",
  exploreAll: "Lihat semua perjalanan →",
  builderLoading: "Memuat perencana perjalanan…",
  builderAria: "Susun perjalananmu di Indonesia",
  destEyebrow: "Pilih destinasi",
  destTitle: "Jelajahi Indonesia, wilayah demi wilayah",
  destP1:
    "ExploreIndonesia.ai menerbitkan itinerary harian pilihan di seluruh Nusantara: Bali, Nusa dan Gili, Jawa, Komodo dan Flores, Lombok, Sumatra, sampai Raja Ampat.",
  destP2:
    "Dari liburan singkat 5 hari di Bali sampai keliling sebulan penuh, setiap perjalanan memuat rute, waktu terbaik, perkiraan biaya, serta penginapan, transfer, dan tur yang bisa dipesan.",
  destP2Mobile:
    "Setiap perjalanan memuat rute, waktu terbaik, biaya, dan penginapan yang bisa dipesan.",
  destP3: "Pilih destinasi untuk melihat semua itinerary-nya (dalam bahasa Inggris).",
};

export function homeT(lang: Lang): HomeDict {
  return lang === "id" ? HOME_ID : HOME_EN;
}

// ── Site chrome (top bar, footer, cookie banner, 404) ─────────
const CHROME_EN = {
  skip: "Skip to main content",
  barAria: "Trip planner announcement",
  barLead: "Plan your Indonesia trip. Book it in minutes. ",
  assemble: "Assemble my trip",
  assembleJumpAria: "Assemble my trip, jump to the trip builder",
  assembleGoAria: "Assemble my trip, go to the trip builder",
  accountAria: "Account",
  myTrips: "My trips",
  logIn: "Log in",
  signUp: "Sign up",
  footerTagline: "AI itinerary planning, powered by real experiences.",
  explore: "Explore",
  exploreAria: "Explore Indonesia destinations",
  plan: "Plan",
  planAria: "Plan your trip",
  tripPlanner: "Trip planner",
  useInAi: "Use in ChatGPT & Claude",
  allItineraries: "All itineraries",
  allDestinations: "All destinations",
  gettingAround: "Getting around",
  myAccount: "My account",
  quickLinks: "Quick Links",
  quickAria: "Quick links",
  visaGuide: "Visa Guide",
  travelCosts: "Travel Costs",
  privacy: "Privacy",
  terms: "Terms",
  cookieSettings: "Cookie settings",
  contact: "Contact",
  instagramAria: "Follow ExploreIndonesia.ai on Instagram",
  msgSent: "Message sent",
  msgReceived: "Your message has been received.",
  thanks: "Thanks for reaching out, we'll get back to you soon. 💚",
  writeFounder: "Write to the founder",
  writeFounderSub:
    "Ideas, feedback, or want to support the project? Drop a note: it goes straight to the founder.",
  yourName: "Your name",
  yourEmail: "Your email",
  yourMessage: "Your message",
  yourMessagePh: "Your message…",
  sending: "Sending…",
  send: "Send message",
  errName: "Please enter your name.",
  errNameLong: "Name is too long.",
  errMsgShort: "Please write at least 10 characters.",
  errMsgLong: "Message is too long.",
  errEmpty: "Please enter your email address.",
  errEmailLong: "Email is too long.",
  errAt: "Email must contain a single “@”.",
  errLocal: "The part before “@” is too long.",
  errEmail: "That email doesn't look right. Check for typos.",
  errTooMany: "Too many messages. Please try again in a minute.",
  errSend: "Couldn't send your message. Please try again.",
  cookieAria: "Cookie preferences",
  cookieText:
    "We use cookies to measure traffic and improve the site (Google Analytics, Contentsquare) and to attribute travel bookings. Nothing non-essential fires until you choose. Read our",
  privacyPolicy: "Privacy Policy",
  necessary: "Strictly necessary",
  necessaryDesc:
    "Required for the site to work (page routing, security, your saved choices). Always on.",
  statistics: "Statistics",
  statisticsDesc:
    "Google Analytics 4, Google Tag Manager and Contentsquare — anonymous traffic and usage measurement.",
  marketing: "Marketing",
  marketingDesc:
    "Travel affiliate attribution (Travelpayouts, GetYourGuide) so partners can credit bookings you make.",
  customize: "Customize",
  rejectAll: "Reject all",
  saveChoices: "Save choices",
  acceptAll: "Accept all",
  nfTitle: "Page not found",
  nfBody: "The page you're looking for doesn't exist or has been moved.",
  goHome: "Go home",
  errTitle: "This page didn't load",
  errBody: "Something went wrong on our end. You can try refreshing or head back home.",
  tryAgain: "Try again",
};

export type ChromeDict = typeof CHROME_EN;

const CHROME_ID: ChromeDict = {
  skip: "Langsung ke konten utama",
  barAria: "Pengumuman perencana perjalanan",
  barLead: "Rencanakan liburanmu di Indonesia. Pesan dalam hitungan menit. ",
  assemble: "Susun perjalananku",
  assembleJumpAria: "Susun perjalananku, ke perencana perjalanan",
  assembleGoAria: "Susun perjalananku, buka perencana perjalanan",
  accountAria: "Akun",
  myTrips: "Perjalananku",
  logIn: "Masuk",
  signUp: "Daftar",
  footerTagline: "Perencana itinerary AI, didukung pengalaman nyata.",
  explore: "Jelajahi",
  exploreAria: "Destinasi di Indonesia",
  plan: "Rencanakan",
  planAria: "Rencanakan perjalananmu",
  tripPlanner: "Perencana perjalanan",
  useInAi: "Pakai di ChatGPT & Claude",
  allItineraries: "Semua itinerary",
  allDestinations: "Semua destinasi",
  gettingAround: "Transportasi",
  myAccount: "Akunku",
  quickLinks: "Tautan cepat",
  quickAria: "Tautan cepat",
  visaGuide: "Panduan visa",
  travelCosts: "Biaya perjalanan",
  privacy: "Privasi",
  terms: "Ketentuan",
  cookieSettings: "Pengaturan cookie",
  contact: "Kontak",
  instagramAria: "Ikuti ExploreIndonesia.ai di Instagram",
  msgSent: "Pesan terkirim",
  msgReceived: "Pesanmu sudah kami terima.",
  thanks: "Terima kasih sudah menghubungi kami, kami akan segera membalas. 💚",
  writeFounder: "Kirim pesan ke pendiri",
  writeFounderSub:
    "Punya ide, masukan, atau mau mendukung proyek ini? Tulis saja: pesanmu langsung sampai ke pendiri.",
  yourName: "Namamu",
  yourEmail: "Email kamu",
  yourMessage: "Pesanmu",
  yourMessagePh: "Tulis pesanmu…",
  sending: "Mengirim…",
  send: "Kirim pesan",
  errName: "Masukkan namamu.",
  errNameLong: "Nama terlalu panjang.",
  errMsgShort: "Tulis minimal 10 karakter.",
  errMsgLong: "Pesan terlalu panjang.",
  errEmpty: "Masukkan alamat email kamu.",
  errEmailLong: "Email terlalu panjang.",
  errAt: "Email harus berisi satu tanda “@”.",
  errLocal: "Bagian sebelum “@” terlalu panjang.",
  errEmail: "Email sepertinya belum benar. Cek lagi penulisannya.",
  errTooMany: "Terlalu banyak pesan. Coba lagi dalam semenit.",
  errSend: "Pesan gagal terkirim. Coba lagi.",
  cookieAria: "Preferensi cookie",
  cookieText:
    "Kami memakai cookie untuk mengukur kunjungan, memperbaiki situs (Google Analytics, Contentsquare), dan mencatat pemesanan perjalanan. Selain yang wajib, tidak ada yang aktif sebelum kamu memilih. Baca",
  privacyPolicy: "Kebijakan Privasi kami",
  necessary: "Wajib",
  necessaryDesc:
    "Dibutuhkan agar situs berjalan (navigasi halaman, keamanan, pilihan yang kamu simpan). Selalu aktif.",
  statistics: "Statistik",
  statisticsDesc:
    "Google Analytics 4, Google Tag Manager, dan Contentsquare untuk mengukur kunjungan dan penggunaan secara anonim.",
  marketing: "Pemasaran",
  marketingDesc:
    "Atribusi afiliasi perjalanan (Travelpayouts, GetYourGuide) agar mitra bisa mencatat pemesanan yang kamu lakukan.",
  customize: "Atur sendiri",
  rejectAll: "Tolak semua",
  saveChoices: "Simpan pilihan",
  acceptAll: "Terima semua",
  nfTitle: "Halaman tidak ditemukan",
  nfBody: "Halaman yang kamu cari tidak ada atau sudah dipindahkan.",
  goHome: "Ke beranda",
  errTitle: "Halaman ini gagal dimuat",
  errBody: "Ada masalah di sisi kami. Coba muat ulang atau kembali ke beranda.",
  tryAgain: "Coba lagi",
};

export function chromeT(lang: Lang): ChromeDict {
  return lang === "id" ? CHROME_ID : CHROME_EN;
}
