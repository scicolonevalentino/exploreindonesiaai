import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery, useQueryErrorResetBoundary } from "@tanstack/react-query";
import {
  Suspense,
  lazy,
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ErrorInfo,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";

import { sanityClient, urlFor } from "@/lib/sanity";
import { inspirationCardImageUrl } from "@/lib/image-urls";
import { FerryRoutesDivider } from "@/components/FerryRoutesDivider";
import { HERO } from "@/data/hero";
import { ogHomeImageUrl } from "@/lib/og";

// Hero background videos are self-hosted from public/ (served at the site root),
// see public/hero-bg-*.mp4.
const HERO_VIDEO_DESKTOP = "/hero-bg-desktop.mp4";
const HERO_VIDEO_MOBILE = "/hero-bg-mobile.mp4";
// Lightweight poster (~97KB) so the first frame paints instantly when the
// <video> mounts, instead of a blank box while preload="none" footage decodes.
const HERO_POSTER = "/hero-bg-poster.jpg";
import { useMarqueeDrag } from "@/hooks/useMarqueeDrag";
import {
  ARTICLES_LIST_QUERY,
  DESTINATIONS,
  TRIP_LENGTHS,
  TRAVELLER_TYPES,
  labelFor,
  type ArticleListItem,
} from "@/lib/sanity-queries";
import { shortTitle } from "@/lib/short-title";
import { DESTINATION_CONTENT } from "@/data/destinations";
import { Logo } from "@/components/Logo";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { hreflangLinks } from "@/lib/i18n";
import { fetchIdArticleCount, readIdCount, withIdCount } from "@/lib/id-presence";

const articlesQO = queryOptions({
  queryKey: ["sanity", "articles"],
  queryFn: async () => {
    try {
      return await sanityClient.fetch<ArticleListItem[]>(ARTICLES_LIST_QUERY);
    } catch (err) {
      // After TanStack Query's last retry, this surfaces to the error boundary.
      // Log here so we capture the underlying network/Sanity error details.
      console.error("[Sanity] articles fetch failed", {
        query: "ARTICLES_LIST_QUERY",
        message: err instanceof Error ? err.message : String(err),
        error: err,
      });
      throw err;
    }
  },
  // Considered fresh for 5 minutes, most home-page revisits skip the network entirely.
  staleTime: 5 * 60_000,
  // Keep in memory for an hour so back-navigation is instant.
  gcTime: 60 * 60_000,
  // Retry transient network / CDN failures with exponential backoff (max 8s).
  // 5 attempts gives a wider window to ride out a brief Sanity/CDN blip before
  // the error boundary shows the "couldn't load" fallback.
  retry: 5,
  retryDelay: (attempt: number) => Math.min(1000 * 2 ** attempt, 8000),
  refetchOnWindowFocus: false,
});

/**
 * How many inspiration cards are treated as "above the fold": preloaded in
 * <head> and rendered eager/high-priority instead of lazy.
 */
const EAGER_CARDS = 3;

function preloadedCardImages(articles: ArticleListItem[] | undefined): string[] {
  if (!Array.isArray(articles)) return [];
  const urls: string[] = [];
  for (const a of articles.slice(0, EAGER_CARDS)) {
    const hero = a?.heroImage;
    if (hero?.asset) urls.push(inspirationCardImageUrl(hero));
  }
  return urls;
}

export const Route = createFileRoute("/")({
  head: ({ loaderData }) => {
    const { data: articles, idCount } = readIdCount<ArticleListItem[]>(loaderData);
    return {
      meta: [
        { title: "AI Indonesia Trip Planner | exploreindonesia.ai" },
        {
          name: "description",
          content:
            "Paste an Indonesia itinerary from ChatGPT, a blog, or your notes and get a structured, day-by-day trip with bookable stays, transfers, tours, and experiences.",
        },
        { property: "og:title", content: "AI Indonesia Trip Planner | exploreindonesia.ai" },
        {
          property: "og:description",
          content: "Paste your Indonesia itinerary and get a bookable, day-by-day plan in seconds.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://exploreindonesia.ai/" },
        // Homepage social card = the brand hero card (src/routes/og[.]jpg.tsx).
        { property: "og:image", content: ogHomeImageUrl() },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: ogHomeImageUrl() },
      ],
      links: [
        // Preload the hero poster — it's the LCP element (see <Hero>). Discovering
        // it in <head> paints it immediately instead of waiting for the JS-mounted
        // background video.
        { rel: "preload", as: "image", href: HERO_POSTER, fetchPriority: "high" },
        // Preload the first inspiration cards. Their <img> tags are SSR'd, but they
        // sit far down the document inside a horizontally scrolling marquee, so the
        // browser only discovers them after layout and then fetches them at Low
        // priority behind the JS bundle and fonts — the 1-2s of empty cards.
        // These <head> hints put them in flight with the very first bytes of HTML.
        // Keep the count small (3): preloading all ~59 would just re-create the
        // priority pile-up in <head>.
        ...preloadedCardImages(articles).map((href) => ({
          rel: "preload",
          as: "image",
          href,
          fetchPriority: "high" as const,
        })),
        { rel: "canonical", href: "https://exploreindonesia.ai/" },
        // Reciprocal with /id, only once Indonesian content exists.
        ...(idCount > 0 ? hreflangLinks("/", "/id") : []),
      ],
    };
  },
  loader: async ({ context }) => {
    const [articles, idCount] = await Promise.all([
      context.queryClient.ensureQueryData(articlesQO),
      fetchIdArticleCount(),
    ]);
    return withIdCount(articles, idCount);
  },
  component: Landing,
});

export function Hero({ showLanguageSwitch = false }: { showLanguageSwitch?: boolean } = {}) {
  // Keep the hero VIDEO off the critical render path: during SSR we render the
  // lightweight poster <img> (the LCP element) but no <video>, so first paint
  // doesn't wait on megabytes of footage. After mount we pick the SINGLE correct
  // source for the viewport, so phones never download the 16MB desktop clip.
  // (Previously useIsMobile returned undefined then desktop on first render, then
  // swapped to mobile after hydration, causing BOTH clips, ~18MB, to download.)
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    setVideoSrc(window.innerWidth < 768 ? HERO_VIDEO_MOBILE : HERO_VIDEO_DESKTOP);
    // No resize listener: swapping src mid-session would download a second clip
    // for no visual gain. The viewport at mount wins.
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden isolate"
      style={{
        background: "linear-gradient(135deg, var(--navy-deep) 0%, var(--blue-bright) 100%)",
      }}
    >
      {/* Poster image — the hero's largest paint, i.e. the LCP element. Eager +
          SSR-rendered (and preloaded in the route head) so it paints immediately;
          the <video> below layers over it once it loads. */}
      <img
        src={HERO_POSTER}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ filter: "saturate(0.95) brightness(0.92)" }}
      />

      {/* Background video, muted, looping, decorative. Mounted only after the
          viewport is known (videoSrc !== null) and streamed off the critical path
          (preload="none"); it layers over the poster above. */}
      {videoSrc && (
        <video
          key={videoSrc}
          className="absolute inset-0 w-full h-full object-cover -z-10 motion-reduce:hidden"
          style={{ filter: "saturate(0.95) brightness(0.92)" }}
          src={videoSrc}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {/* Desktop overlay: subtle base wash for global legibility */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden md:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,45,42,0.35) 0%, rgba(6,45,42,0.25) 50%, rgba(6,45,42,0.55) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Desktop focal scrim: darker ellipse behind the headline area so text
          pops while the video edges stay visible and animated */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden md:block"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 55%, rgba(6,45,42,0.65) 0%, rgba(6,45,42,0.35) 55%, rgba(6,45,42,0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile overlay: stronger but still lets motion show through */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,45,42,0.60) 0%, rgba(6,45,42,0.45) 50%, rgba(6,45,42,0.70) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="absolute top-6 left-6 sm:top-8 sm:left-10 z-10">
        <Link to="/" aria-label="exploreindonesia.ai home" className="inline-block">
          <Logo />
        </Link>
      </div>

      {showLanguageSwitch && (
        <div className="absolute top-6 right-6 sm:top-8 sm:right-10 z-10">
          <LanguageSwitch current="en" href="/id" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-32 pb-24 sm:pt-40 sm:pb-32 text-center">
        <p
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-6 text-white"
          style={{ textShadow: "0 1px 10px rgba(0,0,0,0.7)" }}
        >
          {HERO.eyebrow}
        </p>

        <h1
          className="font-serif text-white leading-[1.1] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold"
          style={{ textShadow: "0 2px 28px rgba(0,0,0,0.75)" }}
        >
          {HERO.title.lead}
          <span
            style={{
              backgroundImage: "linear-gradient(transparent 60%, var(--blue-bright) 60%)",
              WebkitBoxDecorationBreak: "clone",
              boxDecorationBreak: "clone",
            }}
          >
            {HERO.title.highlight1}
          </span>
          {HERO.title.q}
          <br />
          <span className="font-normal italic md:whitespace-nowrap">
            {HERO.title.line2Lead}
            <br className="md:hidden" />
            <span
              className="whitespace-nowrap"
              style={{
                backgroundImage: "linear-gradient(transparent 60%, var(--blue-bright) 60%)",
                WebkitBoxDecorationBreak: "clone",
                boxDecorationBreak: "clone",
              }}
            >
              {HERO.title.highlight2}
            </span>
          </span>
        </h1>

        <p
          className="mt-8 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-white font-light"
          style={{ textShadow: "0 1px 14px rgba(0,0,0,0.65)" }}
        >
          Paste an Indonesia itinerary from ChatGPT, a blog, or your own notes.
          <br className="hidden sm:block" />{" "}
          <span className="font-semibold">
            We turn it into a structured, day-by-day trip with
            <br className="hidden sm:block" /> bookable stays, transfers, tours, and experiences.
          </span>
        </p>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      n: 1,
      title: "Drop your plan",
      body: "Paste it in or drop in a Word, Excel or PDF file. No starting over. No long forms to fill out.",
    },
    {
      n: 2,
      title: "We match it",
      body: "We match your itinerary with vetted experiences from trusted travel platforms and local operators.",
    },
    {
      n: 3,
      title: "You book it",
      body: "Review your trip in one place, then choose the experiences you want to book.",
    },
  ];

  return (
    <section className="w-full px-6 py-12 sm:py-16" style={{ backgroundColor: "var(--cream)" }}>
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-center mb-14"
          style={{ color: "var(--teal-link)" }}
        >
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg mb-6 mx-auto"
                style={{ backgroundColor: "var(--blue-bright)" }}
              >
                {s.n}
              </div>
              <h3
                className="font-serif text-2xl font-semibold mb-3"
                style={{ color: "var(--navy-mid)" }}
              >
                {s.title}
              </h3>
              <p
                className="text-base leading-relaxed text-balance"
                style={{ color: "var(--text-dark)" }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const partners = [
    { name: "Viator", color: "#1f9e87" },
    { name: "Klook", color: "#ef7a23" },
    { name: "Booking.com", color: "#1b3aa0" },
    { name: "GetYourGuide", color: "#e0533a" },
    { name: "12Go", color: "#0d9488" },
    { name: "Hostelworld", color: "#f15a2b" },
    { name: "Trip.com", color: "#287dfa" },
    { name: "Kiwi.com", color: "#00a991" },
    { name: "WayAway", color: "#f5b800" },
    { name: "KKday", color: "#ff5b35" },
    { name: "Rentalcars.com", color: "#f76707" },
    { name: "QEEQ", color: "#2a6df4" },
    { name: "Airalo", color: "#f76b1c" },
    { name: "Welcome Pickups", color: "#ffcc33" },
  ];

  // Duplicate so the marquee loops seamlessly.
  const loop = [...partners, ...partners];
  const trackRef = useRef<HTMLDivElement>(null);
  useMarqueeDrag(trackRef, { step: 180 });

  return (
    <section className="w-full pb-16 pt-4" style={{ backgroundColor: "var(--cream)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <p
          className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-center mb-10 max-w-3xl mx-auto"
          style={{ color: "var(--slate-muted)" }}
        >
          We search across leading travel platforms
        </p>
      </div>

      <div
        className="relative w-full overflow-hidden marquee-pause marquee-reduced-scroll mb-10"
        data-partner-strip="true"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, black 5%, black 95%, transparent 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-4 w-max animate-marquee focus:outline-none"
          data-partner-track="true"
          role="region"
          aria-roledescription="carousel"
          aria-label="Trusted travel partner brands."
        >
          {loop.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="bg-white rounded-xl px-5 py-3 sm:px-7 sm:py-4 border shrink-0"
              data-partner-logo={p.name}
              style={{ borderColor: "var(--border-cream)" }}
            >
              <span
                className="font-bold text-base sm:text-lg whitespace-nowrap"
                style={{ color: p.color }}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-base" style={{ color: "var(--text-dark)" }}>
          Behind these names sit thousands of vetted local operators across Indonesia.
        </p>
      </div>
    </section>
  );
}

// Minimum number of cards we expect for a healthy carousel.
const MIN_EXPECTED_ARTICLES = 4;

/**
 * How many itineraries appear in the homepage carousel. Capped so the row
 * doesn't grow without bound as the catalogue does — both for bandwidth and
 * because the loop time scales with the card count (see .marquee-scaled).
 */
const MARQUEE_CARDS = 20;

type GtagFn = (cmd: string, event: string, params: Record<string, unknown>) => void;
type WindowWithAnalytics = {
  gtag?: GtagFn;
  dataLayer?: Array<Record<string, unknown>>;
};

// GA4 measurement ID, must match the gtag('config', ...) call in __root.tsx.
// Using `send_to` pins the event to this stream so GTM-side GA4 tags don't
// re-forward it and cause double counting.
const GA4_MEASUREMENT_ID = "G-ZNEKVH2ETY";

// Per-session dedupe: { event + slug } only fires once even if both gtag and
// a GTM listener somehow observe the same dataLayer push.
const sentEvents = new Set<string>();

function sendGAEvent(event: string, payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const dedupeKey = `${event}:${payload.item_slug ?? payload.item_id ?? ""}`;
  if (sentEvents.has(dedupeKey)) return;
  sentEvents.add(dedupeKey);

  const w = window as unknown as WindowWithAnalytics;
  try {
    if (typeof w.gtag === "function") {
      // send_to scopes the event to GA4 only → GTM GA4 tags won't duplicate it.
      w.gtag("event", event, { ...payload, send_to: GA4_MEASUREMENT_ID });
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event, ...payload, send_to: GA4_MEASUREMENT_ID });
    }
  } catch {
    // Never let analytics break the page.
  }
}

function cardPayload(article: ArticleListItem, position: number) {
  return {
    event_category: "home_inspiration_carousel",
    item_id: article._id,
    item_name: shortTitle(article.title),
    item_slug: article.slug?.current,
    item_destination: article.destinationPrimary,
    item_trip_length: article.tripLengthBucket,
    position,
    link_url: `/trips/${article.slug?.current ?? ""}`,
  };
}

function trackCardClick(article: ArticleListItem, position: number) {
  const payload = cardPayload(article, position);
  sendGAEvent("select_content", payload);
  sendGAEvent("inspiration_card_click", payload);
}

function InspirationCard({
  article,
  position,
  totalCards,
  isDuplicate = false,
}: {
  article: ArticleListItem;
  position: number;
  totalCards: number;
  /** True for the second copy of the list that makes the marquee loop seamlessly. */
  isDuplicate?: boolean;
}) {
  const router = useRouter();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const slug = article.slug?.current;

  const img = article.heroImage?.asset ? inspirationCardImageUrl(article.heroImage) : null;
  // The first cards are visible on landing: fetch them eagerly at high priority
  // so they resolve the <head> preload above instead of queueing behind the
  // ~110 other lazy card images in the marquee.
  const eager = position < EAGER_CARDS && !isDuplicate;
  const duration =
    typeof article.tripLengthDays === "number" && article.tripLengthDays > 0
      ? `${article.tripLengthDays} ${article.tripLengthDays === 1 ? "day" : "days"}`
      : labelFor(TRIP_LENGTHS, article.tripLengthBucket);

  const traveller = article.travellerTypes?.[0]
    ? labelFor(TRAVELLER_TYPES, article.travellerTypes[0])
    : labelFor(DESTINATIONS, article.destinationPrimary);
  const title = shortTitle(article.title);

  // Route prefetch when the card scrolls into view.
  useEffect(() => {
    const el = linkRef.current;
    if (!el || !slug) return;
    const prefetch = () =>
      router.preloadRoute({ to: "/trips/$slug", params: { slug } }).catch(() => {});
    if (typeof IntersectionObserver === "undefined") {
      prefetch();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            prefetch();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0.5] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug, router]);

  // Arrow-key navigation between sibling cards in the same marquee row.
  const handleKeyDown = useCallback((e: ReactKeyboardEvent<HTMLAnchorElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End")
      return;
    const current = linkRef.current;
    if (!current) return;
    const parent = current.parentElement;
    if (!parent) return;
    const siblings = Array.from(
      parent.querySelectorAll<HTMLAnchorElement>('[data-inspiration-card="true"]'),
    );
    const idx = siblings.indexOf(current);
    if (idx === -1) return;
    e.preventDefault();
    let next = idx;
    if (e.key === "ArrowRight") next = Math.min(idx + 1, siblings.length - 1);
    if (e.key === "ArrowLeft") next = Math.max(idx - 1, 0);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = siblings.length - 1;
    siblings[next]?.focus();
  }, []);

  return (
    <Link
      ref={linkRef}
      to="/trips/$slug"
      params={{ slug: article.slug.current }}
      preload="intent"
      onClick={() => trackCardClick(article, position)}
      onKeyDown={handleKeyDown}
      data-inspiration-card="true"
      aria-label={`${title}${duration ? `, ${duration}` : ""}${traveller ? `, for ${traveller}` : ""}. Card ${position + 1} of ${totalCards}.`}
      className="group relative block w-[260px] sm:w-[300px] shrink-0 snap-start rounded-2xl overflow-hidden border bg-white transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 cursor-pointer"
      style={{
        borderColor: "var(--border-cream)",
        cursor: "pointer",
        // @ts-expect-error CSS custom prop for focus ring
        "--tw-ring-color": "var(--blue-bright)",
      }}
    >
      <div
        className="aspect-[4/5] w-full overflow-hidden"
        style={{ backgroundColor: "var(--blue-soft)" }}
      >
        {img && (
          <img
            src={img}
            alt={article.heroImage?.alt ?? article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            width={600}
            height={750}
            loading={eager ? "eager" : "lazy"}
            // Only the eager cards get an explicit priority. Marking the rest
            // "low" would also demote cards that ARE on screen on a wide
            // viewport; loading="lazy" already deprioritises them enough.
            fetchPriority={eager ? "high" : undefined}
            decoding="async"
          />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(6,45,42,0.85) 0%, rgba(6,45,42,0.15) 55%, transparent 100%)",
          }}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white" aria-hidden="true">
        {duration && (
          <p
            className="text-[11px] uppercase tracking-[0.2em] mb-1.5"
            style={{ color: "var(--blue-ice)" }}
          >
            {duration}
          </p>
        )}
        <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug group-hover:underline underline-offset-4 decoration-2">
          {title}
        </h3>
        {traveller && <p className="mt-1 text-xs text-white/80">{traveller}</p>}
      </div>
    </Link>
  );
}

function CardSkeleton() {
  return (
    <div
      className="w-[260px] sm:w-[300px] shrink-0 rounded-2xl overflow-hidden border animate-skeleton"
      style={{ borderColor: "var(--border-cream)", backgroundColor: "var(--cream)" }}
      aria-hidden="true"
    >
      <div className="aspect-[4/5] w-full" style={{ backgroundColor: "var(--blue-soft)" }} />
      <div className="p-5 space-y-2">
        <div className="h-2.5 w-16 rounded" style={{ backgroundColor: "var(--border-cream)" }} />
        <div className="h-4 w-3/4 rounded" style={{ backgroundColor: "var(--border-cream)" }} />
        <div className="h-3 w-1/2 rounded" style={{ backgroundColor: "var(--border-cream)" }} />
      </div>
    </div>
  );
}

function InspirationSkeleton() {
  return (
    <div
      className="w-full overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Loading trip inspiration"
    >
      <div className="flex gap-5 px-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

function InspirationFallback({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div
        className="rounded-2xl border p-8 sm:p-10 text-center"
        style={{ borderColor: "var(--border-cream)", backgroundColor: "var(--cream)" }}
        role="status"
      >
        <p className="font-serif text-xl mb-2" style={{ color: "var(--navy-deep)" }}>
          Trip inspiration is on its way.
        </p>
        <p className="text-sm mb-5" style={{ color: "var(--slate-muted)" }}>
          {message}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--blue-bright)" }}
            >
              Try again
            </button>
          )}
          <Link
            to="/trips"
            className={
              onRetry
                ? "inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg border bg-white transition-colors hover:bg-[var(--cream)]"
                : "inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg text-white transition-opacity hover:opacity-90"
            }
            style={
              onRetry
                ? { borderColor: "var(--border-cream)", color: "var(--navy-deep)" }
                : { backgroundColor: "var(--blue-bright)" }
            }
          >
            See all trips →
          </Link>
        </div>
      </div>
    </div>
  );
}

class InspirationBoundary extends Component<
  { children: ReactNode; onReset?: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[Inspiration] fetch failed after retries, using fallback UI", {
      fallbackPath: "InspirationFallback (error boundary)",
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
    });
  }
  // Clear the errored query (TanStack) so the suspense query refetches, then
  // drop our error state so the children re-render and re-attempt the load.
  handleRetry = () => {
    this.props.onReset?.();
    this.setState({ hasError: false });
  };
  render() {
    if (this.state.hasError) {
      return (
        <InspirationFallback
          message="We couldn't load our top trips right now. Browse the full collection instead."
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}

/**
 * Wires the error boundary to TanStack's query-error reset so the "Try again"
 * button actually re-fetches the inspiration query instead of replaying the
 * cached failure.
 */
function InspirationContent() {
  const { reset } = useQueryErrorResetBoundary();
  return (
    <InspirationBoundary onReset={reset}>
      <Suspense fallback={<InspirationSkeleton />}>
        <InspirationMarquee />
      </Suspense>
    </InspirationBoundary>
  );
}

function InspirationMarquee() {
  const { data: articles } = useSuspenseQuery(articlesQO);
  const trackRef = useRef<HTMLDivElement>(null);
  useMarqueeDrag(trackRef, { step: 240 });

  if (!articles || articles.length === 0) {
    console.warn("[Inspiration] Sanity returned no articles, using empty fallback", {
      fallbackPath: "InspirationFallback (empty result)",
      count: articles?.length ?? 0,
    });
    return (
      <InspirationFallback message="New itineraries are being prepared. Check back soon, or explore everything we already have." />
    );
  }

  const fewerThanExpected = articles.length < MIN_EXPECTED_ARTICLES;
  // Only the newest few ride the carousel. The row is ambient decoration, not a
  // browse surface — /trips is — and every extra card is another image the page
  // eventually downloads: at 59 articles an engaged session pulled ~1.6MB just
  // from this row. Articles arrive ordered by articleCreatedDate desc, so this
  // keeps the freshest ones.
  const shown = articles.slice(0, MARQUEE_CARDS);
  const loop = [...shown, ...shown];

  return (
    <>
      {fewerThanExpected && (
        <div className="mx-auto max-w-6xl px-6 mb-6 text-center">
          <p className="text-xs" style={{ color: "var(--slate-muted)" }}>
            Showing {articles.length} of our newest trips, more on the way.
          </p>
        </div>
      )}
      <div
        className="relative w-full overflow-hidden marquee-pause marquee-reduced-scroll"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, black 3%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, black 3%, black 92%, transparent 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 w-max animate-marquee marquee-scaled focus:outline-none"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${shown.length} Indonesia trip itineraries.`}
          // Scroll speed is derived from the card count (see .marquee-scaled),
          // so publishing more itineraries lengthens the loop instead of
          // speeding the row up.
          style={{ "--marquee-cards": shown.length } as CSSProperties}
        >
          {loop.map((a, i) => (
            <InspirationCard
              key={`${a._id}-${i}`}
              article={a}
              position={i % shown.length}
              totalCards={shown.length}
              isDuplicate={i >= shown.length}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export function Inspiration() {
  return (
    <section
      id="inspiration"
      className="w-full py-12 sm:py-16 scroll-mt-4"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-4"
            style={{ color: "var(--teal-link)" }}
          >
            Need inspiration?
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight"
            style={{ color: "var(--navy-mid)" }}
          >
            Browse curated Indonesia itineraries
          </h2>
          <p
            className="mt-4 text-base sm:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--text-dark)" }}
          >
            Hand-picked routes across the archipelago. Start from one, make it yours.
          </p>
        </div>
      </div>

      <InspirationContent />

      <div className="text-center mt-12 px-6">
        <Link
          to="/trips"
          className="inline-flex items-center gap-2 font-semibold text-base px-7 py-3.5 rounded-lg text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--blue-bright)" }}
        >
          Explore all trips →
        </Link>
      </div>
    </section>
  );
}

// The live P1 builder is by far the heaviest thing on the homepage (it pulls in
// jsPDF, the Supabase client and the whole interactive flow). Load it as its own
// chunk, on demand, instead of bundling it into the homepage's initial JS. The
// /p1 route still imports P1Page directly and SSRs as before.
const P1Page = lazy(() => import("./p1").then((m) => ({ default: m.P1Page })));

function BuilderPlaceholder() {
  // Reserves vertical space so swapping in the builder doesn't shift layout, and
  // gives a quiet on-brand loading state.
  return (
    <div
      className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-24 text-center"
      style={{ minHeight: 560 }}
      role="status"
      aria-live="polite"
    >
      <div
        className="h-9 w-9 animate-spin rounded-full border-2 border-current border-t-transparent"
        style={{ color: "var(--blue-bright)" }}
        aria-hidden="true"
      />
      <p className="mt-4 text-sm" style={{ color: "var(--slate-muted)" }}>
        Loading the trip builder…
      </p>
    </div>
  );
}

function EmbeddedPrototype() {
  // The builder sits below the fold, so we neither ship nor mount it until the
  // section is about to scroll into view. SSR renders the placeholder; the client
  // swaps in the real builder once it's near the viewport (or immediately if
  // IntersectionObserver is unavailable). This keeps the homepage's initial load
  // free of the builder's ~1 MB of JS.
  const [show, setShow] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <section
      id="try-it"
      aria-label="Build your Indonesia trip"
      className="w-full scroll-mt-14"
      style={{ backgroundColor: "#faf9f5" }}
    >
      <div ref={sentinelRef} aria-hidden="true" />
      {show ? (
        <Suspense fallback={<BuilderPlaceholder />}>
          <P1Page embedded />
        </Suspense>
      ) : (
        <BuilderPlaceholder />
      )}
    </section>
  );
}

export function BrowseByDestination() {
  return (
    <section className="w-full px-6 py-12 sm:py-16" style={{ backgroundColor: "var(--cream)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-4"
            style={{ color: "var(--teal-link)" }}
          >
            Browse by destination
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight"
            style={{ color: "var(--navy-mid)" }}
          >
            Explore Indonesia, region by region
          </h2>
          <p
            className="mt-4 text-base sm:text-lg max-w-3xl mx-auto"
            style={{ color: "var(--text-dark)" }}
          >
            ExploreIndonesia.ai publishes hand-picked, day-by-day itineraries across the whole
            archipelago: Bali, the Nusa and Gili islands, Java, Komodo and Flores, Lombok, Sumatra
            and Raja Ampat.
            <span className="hidden sm:block mt-3">
              From 5-day Bali escapes to month-long grand tours, every trip lays out the route, the
              best time to go, rough costs and bookable stays, transfers and tours.
            </span>
            <span className="block sm:hidden mt-3">
              Every trip lays out the route, the best time to go, costs and bookable stays.
            </span>
            <span className="block mt-4 font-semibold text-balance">
              Pick a destination to see every itinerary we have for it.
            </span>
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {DESTINATION_CONTENT.map((d) => (
            <Link
              key={d.slug}
              to="/destinations/$destination"
              params={{ destination: d.slug }}
              className="group rounded-2xl border-2 bg-white px-5 py-6 text-center transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[var(--teal-link)] hover:bg-[var(--teal-link)] hover:shadow-xl focus:outline-none focus-visible:-translate-y-1 focus-visible:border-[var(--teal-link)] focus-visible:bg-[var(--teal-link)] focus-visible:shadow-xl"
              style={{ borderColor: "var(--border-cream)" }}
            >
              <span className="font-sans text-lg font-semibold leading-snug text-[var(--navy-deep)] transition-colors group-hover:text-white group-focus-visible:text-white">
                {d.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landing() {
  const { idCount } = readIdCount<ArticleListItem[]>(Route.useLoaderData());
  return (
    <main className="min-h-screen">
      <Hero showLanguageSwitch={idCount > 0} />
      <HowItWorks />
      <EmbeddedPrototype />
      <Trust />
      <Inspiration />
      <BrowseByDestination />
      <FerryRoutesDivider />
    </main>
  );
}
