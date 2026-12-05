// P1 ad-hoc landing page: prompt-first trip builder, real AI + real matching.
//
// Visual language deliberately mirrors /prototype (same stages, palette,
// typography, card anatomy) — the only difference is that the trip here is
// generated live and the Book links are real affiliate deep links.

import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BedDouble,
  Camera,
  Car,
  ExternalLink,
  FileUp,
  Footprints,
  Info,
  Lightbulb,
  Loader2,
  Lock,
  Mic,
  ShieldCheck,
  Ship,
  Sparkles,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics-events";
import { trackAffiliateClick } from "@/lib/affiliate-tracking";
import { OpenAIIcon, ClaudeIcon } from "@/components/BrandIcons";
import { downloadItineraryPdf } from "@/lib/trip/pdf";
import { ANON_GENERATION_LIMIT, DAILY_GENERATION_LIMIT } from "@/lib/trip/limits";
import { capturePrompt } from "@/lib/prompt-capture";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import {
  countAnonGenerationsToday,
  countGenerationsToday,
  logAnonGeneration,
  logGeneration,
} from "@/lib/supabase/generations";
import type { Insight, InsightLabel, ItineraryItem, Trip } from "@/lib/trip/types";
import { tripStops, type StopExperience } from "@/lib/trip/places";
import { useUser } from "@/lib/supabase/useUser";
import { saveTrip } from "@/lib/supabase/trips";
import { flushPendingProfile } from "@/lib/supabase/profile";
import { sendWelcomeEmailOnce } from "@/lib/welcome-email.functions";
import { AuthSaveModal } from "@/components/AuthSaveModal";
import { GenerationLimitModal } from "@/components/GenerationLimitModal";
import { AuthStatus } from "@/components/AuthStatus";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { PUBLIC_AUTH_UI } from "@/lib/public-auth-ui";
import { toast } from "sonner";
import { builderT, noMatchReasonLabel, slotLabel, type Lang } from "@/lib/i18n";

// localStorage key for stashing a freshly built trip when a signed-out visitor
// clicks the CTA — restored + auto-saved after they complete the magic link.
const PENDING_TRIP_KEY = "ei:pendingTrip";

// localStorage key for the prompt a signed-out visitor typed when they hit the
// anonymous generation cap — restored into the box after signup so they can
// pick up exactly where the signup wall interrupted them.
const PENDING_PROMPT_KEY = "ei:pendingPrompt";

// Lazy: pulls in d3-geo + the bundled topology only when the Map tab is opened.
const TripMap = lazy(() => import("@/components/TripMap"));

export const Route = createFileRoute("/p1")({
  head: () => ({
    meta: [
      { title: "Build your Indonesia trip, exploreindonesia.ai" },
      {
        name: "description",
        content:
          "Paste your Indonesia trip idea or itinerary and get a day-by-day plan with real, bookable prices.",
      },
      // Ad-hoc P1 test page — keep out of the index until it graduates.
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: "https://exploreindonesia.ai/p1" }],
  }),
  component: P1Page,
});

/* -------------------------------------------------------------------------- */
/*  Partner branding (same treatment as /prototype SOURCE_LABEL/SOURCE_COLOR) */
/* -------------------------------------------------------------------------- */

const PARTNER_LABEL: Record<string, string> = {
  viator: "VIATOR",
  getyourguide: "GETYOURGUIDE",
  klook: "KLOOK",
  booking: "BOOKING.COM",
  "12go": "12GO",
  airalo: "AIRALO",
  welcomepickups: "WELCOME PICKUPS",
};
const PLATFORM_NAME: Record<string, string> = {
  viator: "Viator",
  getyourguide: "GetYourGuide",
  klook: "Klook",
  booking: "Booking.com",
  "12go": "12Go",
  airalo: "Airalo",
  welcomepickups: "Welcome Pickups",
};
const PARTNER_COLOR: Record<string, string> = {
  viator: "#1f9e87",
  getyourguide: "#e0533a",
  klook: "#ef7a23",
  booking: "#1b3aa0",
  "12go": "#f1b73a",
  airalo: "#d8326e",
  welcomepickups: "#16a34a",
};

const MIN_PASTE_LENGTH = 20;

// Branded fallback thumbnail per category, used when a partner returns no photo
// (eSIM, ferry, GetYourGuide/Klook, non-Viator recommended). Looks intentional
// instead of an empty box. Real photos can replace these later.
const CATEGORY_THUMB: Record<string, { Icon: LucideIcon; grad: string }> = {
  esim: { Icon: Wifi, grad: "linear-gradient(135deg,#0e7490,#155e75)" },
  ferry_transport: { Icon: Ship, grad: "linear-gradient(135deg,#1e6fb0,#0d3b66)" },
  private_transfer: { Icon: Car, grad: "linear-gradient(135deg,#475569,#1e293b)" },
  activity: { Icon: Camera, grad: "linear-gradient(135deg,#0a8a6e,#065f46)" },
  spa_wellness: { Icon: Sparkles, grad: "linear-gradient(135deg,#be4a7a,#7c2d52)" },
  accommodation: { Icon: BedDouble, grad: "linear-gradient(135deg,#5a4cb0,#312e81)" },
};
const DEFAULT_THUMB = { Icon: Camera, grad: "linear-gradient(135deg,#0a8a6e,#065f46)" };

// Day items render grouped into these slots, in this order. "Full day" first so
// a whole-day tour sits above any stray Morning/Afternoon items.
const SLOT_ORDER = ["Full day", "Morning", "Afternoon", "Evening"] as const;

const INSIGHT_LABEL: Record<
  InsightLabel,
  { key: "insightAiBlindSpot" | "insightLocal" | "insightEasyToMiss"; bg: string; fg: string }
> = {
  ai_blind_spot: { key: "insightAiBlindSpot", bg: "var(--gold-warm)", fg: "var(--navy-deep)" },
  local_knowledge: { key: "insightLocal", bg: "var(--blue-bright)", fg: "#ffffff" },
  easy_to_miss: { key: "insightEasyToMiss", bg: "var(--navy-deep)", fg: "#ffffff" },
};

/* -------------------------------------------------------------------------- */
/*  GA4                                                                       */
/* -------------------------------------------------------------------------- */

// GA4 affiliate click event. trackAffiliateClick forwards to GA4 via gtag and
// tags item.deepLink as handled so the global affiliate listener (see
// src/lib/affiliate-tracking.ts) doesn't double-count this same click.
function fireAffiliateClick(item: ItineraryItem) {
  trackAffiliateClick(
    {
      partner: item.partner,
      category: item.category,
      location: item.location,
      price: item.price,
    },
    item.deepLink,
  );
}

// EKTA travel-insurance affiliate (Travelpayouts). Shown as the last card in
// every trip, just before Save & Download.
const EKTA_INSURANCE_URL = "https://ektatraveling.tpx.lu/P8hvoSQm";

// Insurance CTA lands in the same affiliate funnel (partner "ekta"). Deduped
// against the global affiliate listener by the EKTA URL.
function fireInsuranceClick() {
  trackAffiliateClick({ partner: "ekta", category: "travel_insurance" }, EKTA_INSURANCE_URL);
}

/* -------------------------------------------------------------------------- */
/*  Page: input → building → trip                                             */
/* -------------------------------------------------------------------------- */

type Stage = "input" | "building" | "trip";

// `embedded` = rendered inside the homepage layout (/p1-home): the page chrome
// (HelloBar with its own auth links) is present there, so skip the floating
// auth chip, and scroll within the section instead of jumping to page top.
export function P1Page({
  embedded = false,
  lang = "en",
}: { embedded?: boolean; lang?: Lang } = {}) {
  const [stage, setStage] = useState<Stage>("input");
  const [prompt, setPrompt] = useState("");
  const [trip, setTrip] = useState<Trip | null>(null);
  const [matching, setMatching] = useState(false);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [limitOpen, setLimitOpen] = useState(false);
  // Signup wall shown when a signed-out visitor exhausts the anonymous cap.
  const [signupWallOpen, setSignupWallOpen] = useState(false);
  const { user, loading: userLoading } = useUser();
  const restoredRef = useRef(false);
  const komoStartedRef = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const B = builderT(lang);

  useEffect(() => {
    if (embedded) {
      // Keep the homepage where it is on first paint; align to the section on
      // stage changes (building → trip).
      if (stage !== "input") rootRef.current?.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [stage, embedded]);

  // While a trip is on screen, the floating Komo chat would sit on top of the
  // sticky totals bar (Edit / Save & Download) on phones. CamilleWidgets hides
  // Komo while this class is on <html>.
  useEffect(() => {
    if (stage === "input") return;
    const root = document.documentElement;
    root.classList.add("ei-builder-active");
    return () => root.classList.remove("ei-builder-active");
  }, [stage]);

  // After a signed-out visitor builds a trip and clicks "Save & Download",
  // they register in the modal and come back here signed in (magic link or
  // Google). Finish the action they originally asked for: restore the stashed
  // trip, persist their consent/phone, save the trip, and start the PDF
  // download. Only signed-in users consume the stash, so a refresh while
  // logged out keeps it intact.
  useEffect(() => {
    if (userLoading || !user || restoredRef.current) return;
    restoredRef.current = true;
    // Persist the stashed consent/profile first so first_name is on the row,
    // then fire the one-time welcome email (idempotent server-side).
    void flushPendingProfile().then(() => {
      void sendWelcomeEmailOnce();
    });
    const raw = window.localStorage.getItem(PENDING_TRIP_KEY);
    if (!raw) {
      // No built-trip stash: this may be a return from the anonymous signup
      // wall. Repopulate the prompt they were about to build so they resume in
      // one tap — now under the higher signed-in cap.
      const pendingPrompt = window.localStorage.getItem(PENDING_PROMPT_KEY);
      if (pendingPrompt) {
        setPrompt(pendingPrompt);
        window.localStorage.removeItem(PENDING_PROMPT_KEY);
      }
      return;
    }
    window.localStorage.removeItem(PENDING_PROMPT_KEY); // trip stash wins over a bare prompt
    try {
      const stash = JSON.parse(raw) as {
        trip: Trip;
        insights?: Insight[];
        added?: string[];
        prompt?: string;
      };
      setPrompt(stash.prompt ?? "");
      setInsights(stash.insights ?? []);
      setTrip(stash.trip);
      setStage("trip");
      saveTrip({
        trip: stash.trip,
        insights: stash.insights ?? [],
        added: new Set(stash.added ?? []),
        prompt: stash.prompt ?? "",
      })
        .then(() => {
          toast.success(B.savedDownloading);
          downloadItineraryPdf(
            stash.trip,
            new Set(stash.added ?? []),
            stash.insights ?? [],
            lang,
          ).catch(() => toast.error(B.pdfFailed));
        })
        .catch(() => toast.error(B.autoSaveFailed));
    } catch {
      // Corrupt stash — drop it silently.
    }
    window.localStorage.removeItem(PENDING_TRIP_KEY);
  }, [userLoading, user]);

  // Incoming pre-filled prompt, e.g. handed off from the Ask Komo widget via
  // /p1?prompt=... . Fill the box and assemble immediately, as if the visitor
  // had typed it and pressed the button.
  useEffect(() => {
    if (komoStartedRef.current) return;
    const incoming = new URLSearchParams(window.location.search).get("prompt");
    if (incoming && incoming.trim().length >= MIN_PASTE_LENGTH) {
      komoStartedRef.current = true;
      setPrompt(incoming);
      void buildTrip(incoming);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function buildTrip(overridePrompt?: string) {
    const submitted = (overridePrompt ?? prompt).trim();
    // Daily free-generation caps (client-side, fail open). Signed-in users get
    // the higher cap and, at it, the Pro-demand modal. Signed-out visitors get
    // the lower ANON cap and, at it, the SIGNUP WALL — so creating an account
    // unlocks more planning (the conversion goal), not less.
    // With the public login UI off (affiliate-only mode) there is nothing to
    // sign up FOR, so both caps fail open rather than dead-ending the visitor.
    if (!PUBLIC_AUTH_UI) {
      // no cap, no wall
    } else if (user) {
      const usedToday = await countGenerationsToday();
      if (usedToday >= DAILY_GENERATION_LIMIT) {
        trackEvent("generation_limit_reached", {
          used_today: usedToday,
          daily_limit: DAILY_GENERATION_LIMIT,
        });
        setLimitOpen(true);
        return;
      }
    } else {
      const usedAnon = countAnonGenerationsToday();
      if (usedAnon >= ANON_GENERATION_LIMIT) {
        trackEvent("signup_wall_reached", {
          used_today: usedAnon,
          anon_limit: ANON_GENERATION_LIMIT,
        });
        // Keep the prompt so it's waiting in the box after they sign up.
        try {
          window.localStorage.setItem(PENDING_PROMPT_KEY, submitted);
        } catch {
          // best-effort
        }
        setSignupWallOpen(true);
        return;
      }
    }

    // Capture the submitted prompt for product insight (consent-gated, best-effort).
    capturePrompt(submitted);

    setError(null);
    setStage("building");
    setTrip(null);
    setInsights([]);

    let meta: { title: string; summary: string; days: number } = {
      title: B.fallbackTitle,
      summary: "",
      days: 0,
    };
    const collected: ItineraryItem[] = [];

    try {
      const res = await fetch("/api/public/build-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // English keeps the exact pre-i18n body; Indonesian adds lang so the
        // model writes the user-facing text in Bahasa Indonesia.
        body: JSON.stringify(lang === "id" ? { prompt: submitted, lang } : { prompt: submitted }),
      });

      // Validation / rate-limit errors come back as plain JSON, not a stream.
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(
          data.error === "generation_failed" ? B.buildFailed : (data.error ?? B.somethingWrong),
        );
      }

      // Read the Server-Sent Events: a `meta` line, then one `item` per item,
      // then `insights` and `done`. Render each item the moment it arrives.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let streamError = false;
      let tooLong = false;
      let finished = false; // only a `done` event means the plan is complete
      let refusalReason = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const events = buf.split("\n\n");
        buf = events.pop() ?? ""; // keep the trailing partial event
        for (const evt of events) {
          const dataLine = evt.split("\n").find((l) => l.startsWith("data:"));
          if (!dataLine) continue;
          let msg: {
            type: string;
            meta?: typeof meta;
            item?: ItineraryItem;
            insights?: Insight[];
            reason?: string;
            error?: string;
          };
          try {
            msg = JSON.parse(dataLine.slice(5).trim());
          } catch {
            continue;
          }
          if (msg.type === "meta" && msg.meta) {
            meta = msg.meta;
            setStage("trip");
            setMatching(true);
            setTrip({ ...meta, items: [] });
          } else if (msg.type === "item" && msg.item) {
            collected.push(msg.item);
            setTrip({ ...meta, items: [...collected] });
          } else if (msg.type === "insights") {
            const got = msg.insights ?? [];
            setInsights(got);
            if (got.length) trackEvent("insights_shown", { count: got.length });
          } else if (msg.type === "refusal") {
            refusalReason = msg.reason || B.refusalDefault;
          } else if (msg.type === "done") {
            finished = true;
          } else if (msg.type === "error") {
            streamError = true;
            tooLong = msg.error === "trip_too_long";
          }
        }
      }

      // A refusal is the guardrail declining off-topic/abusive input — surface
      // its message and send the user back to the prompt, not a generic error.
      if (refusalReason) {
        trackEvent("trip_refused", {});
        throw new Error(refusalReason);
      }
      if (tooLong) throw new Error(B.tripTooLong);
      if (streamError || !finished || collected.length === 0) {
        throw new Error(B.buildFailed);
      }
      trackEvent("trip_generated", { days: meta.days, items: collected.length });
      // Count this completed build against the right daily allowance (server
      // row for signed-in users, localStorage for anonymous). Best-effort.
      if (user) void logGeneration();
      else logAnonGeneration();

      // Phase 2: resolve affiliate matches while the user reads the plan.
      const matchRes = await fetch("/api/public/match-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: collected }),
      });
      if (matchRes.ok) {
        const matchData = (await matchRes.json()) as { items: ItineraryItem[] };
        setTrip({ ...meta, items: matchData.items });
      } else {
        // Plan is still useful without matches — degrade, don't fail.
        setTrip({
          ...meta,
          items: collected.map((it) =>
            it.matchStatus === "pending"
              ? {
                  ...it,
                  matchStatus: "no_match",
                  noMatchReason: B.matchingUnavailable,
                }
              : it,
          ),
        });
      }
      setMatching(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : B.somethingWrong);
      setStage("input");
    }
  }

  return (
    <div
      ref={rootRef}
      className={embedded ? "flex flex-col" : "min-h-screen flex flex-col"}
      style={{ backgroundColor: "#faf9f5" }}
    >
      {!embedded && (
        <LanguageSwitch
          current={lang}
          href={lang === "id" ? "/p1" : "/id/p1"}
          compact
          tone="light"
          className="!absolute left-4 top-4 z-40"
        />
      )}
      {PUBLIC_AUTH_UI && !embedded && <AuthStatus lang={lang} />}
      {stage === "input" && (
        <InputStage
          value={prompt}
          onChange={setPrompt}
          onStart={buildTrip}
          error={error}
          embedded={embedded}
          lang={lang}
        />
      )}
      {stage === "building" && <BuildingStage lang={lang} />}
      {stage === "trip" && trip && (
        <TripStage
          trip={trip}
          matching={matching}
          insights={insights}
          prompt={prompt}
          onEdit={() => setStage("input")}
          lang={lang}
        />
      )}
      <GenerationLimitModal
        open={limitOpen}
        onOpenChange={setLimitOpen}
        limit={DAILY_GENERATION_LIMIT}
        lang={lang}
      />
      <AuthSaveModal
        open={signupWallOpen}
        onOpenChange={setSignupWallOpen}
        onBeforeAuth={() => {}}
        title={B.wallTitle}
        description={B.wallDescription}
        lang={lang}
      />
    </div>
  );
}

/* ---- Stage 1: Input (prototype hero + paste card) ---- */

const INPUT_COPY = {
  en: {
    label: "Drop your itinerary, or describe your trip",
    placeholder:
      "e.g. 10 days in Bali and the Gili Islands in July, couple, mid-range, love snorkeling and food, or paste a full itinerary here",
    stopDictation: "Stop dictation",
    speak: "Speak your trip",
    listeningTap: "Listening… tap to stop",
    listening: "Listening, speak now.",
    reading: "Reading your file…",
    loaded: "loaded — edit above, then assemble",
    upload: "Or upload a Word, Excel or PDF itinerary",
    privacy: "Read in your browser. Your file is never uploaded or stored.",
    ready: "Looks good, ready to assemble.",
    assemble: "Assemble my trip",
    alsoWorks: "Also works inside",
    and: "and",
    connect: "Connect it",
  },
  id: {
    label: "Masukkan itinerary kamu, atau ceritakan rencana liburanmu",
    placeholder:
      "Misalnya: 4 hari 3 malam di Yogyakarta bulan Juli, berdua, budget menengah, suka kuliner dan candi. Atau tempel itinerary lengkap di sini",
    stopDictation: "Hentikan dikte",
    speak: "Ucapkan rencanamu",
    listeningTap: "Mendengarkan… ketuk untuk berhenti",
    listening: "Mendengarkan, silakan bicara.",
    reading: "Membaca file kamu…",
    loaded: "sudah dimuat. Sunting di atas, lalu susun",
    upload: "Atau unggah itinerary Word, Excel, atau PDF",
    privacy: "Dibaca di browser kamu. File tidak pernah diunggah atau disimpan.",
    ready: "Sudah oke, siap disusun.",
    assemble: "Susun perjalananku",
    alsoWorks: "Bisa juga dipakai di",
    and: "dan",
    connect: "Hubungkan",
  },
} as const;

function InputStage({
  value,
  onChange,
  onStart,
  error,
  embedded = false,
  lang = "en",
}: {
  value: string;
  onChange: (next: string) => void;
  onStart: () => void;
  error: string | null;
  embedded?: boolean;
  lang?: "en" | "id";
}) {
  const L = INPUT_COPY[lang];
  const B = builderT(lang);
  const trimmedLength = value.trim().length;
  const canSubmit = trimmedLength >= MIN_PASTE_LENGTH;

  // Voice-to-text: dictate the prompt via the browser Web Speech API. The mic is
  // hidden where the browser can't do it (e.g. Firefox). Transcript is appended
  // to whatever's already typed, so the user can mix typing and speaking.
  const { status: micStatus, toggle: toggleMic } = useSpeechToText((text) => {
    onChange(value ? `${value} ${text}` : text);
  });
  useEffect(() => {
    if (micStatus === "error") {
      toast.error(B.micError);
    }
  }, [micStatus, B]);

  // Upload an itinerary file (Word/Excel). Parsed in-browser via the lazily
  // imported extractor; only the resulting text is placed into the textarea so
  // the user sees and can edit exactly what the model will read.
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  // Pointer-driven highlight: hover covers mouse, pressed covers touch (tap),
  // so the upload zone visibly reacts on both desktop and mobile.
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const handleFile = async (file: File) => {
    setUploadError(null);
    setUploadedName(null);
    setUploading(true);
    try {
      const { extractDocument } = await import("@/lib/trip/document-extract");
      const res = await extractDocument(file);
      onChange(res.text);
      setUploadedName(res.filename);
      trackEvent("itinerary_uploaded", { kind: res.kind, truncated: res.truncated });
      if (res.truncated) {
        toast.info(B.uploadTruncated);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : B.uploadFailed);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = ""; // allow re-uploading the same file
    }
  };

  const handleStart = () => {
    trackEvent("assemble_trip_click");
    onStart();
  };

  return (
    <div
      className={embedded ? "w-full" : "flex-1 w-full"}
      style={{
        background: "radial-gradient(ellipse at top, #0a4a47 0%, #062d2a 65%, #041e1c 100%)",
        color: "#f2eee4",
      }}
    >
      <section
        className={`mx-auto max-w-4xl px-6 text-center ${embedded ? "py-10" : "pt-20 sm:pt-12 pb-20"}`}
      >
        {/* On the homepage the top Hero already carries this headline + intro,
            so the embedded builder shows only the input to avoid duplication.
            The standalone /p1 page keeps its own hero. */}
        {!embedded && (
          <>
            <p
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] mb-6"
              style={{ color: "var(--blue-ice)" }}
            >
              {B.heroKicker}
            </p>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.05] mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {B.heroTitle}
            </h1>
            <p
              className="text-4xl sm:text-6xl md:text-7xl italic leading-[1.05] mb-10"
              style={{ fontFamily: "var(--font-serif)", color: "var(--gold-warm)" }}
            >
              {B.heroMakeIt}
              <span className="whitespace-nowrap">{B.heroReady}</span>
            </p>
            <p className="text-base sm:text-lg max-w-2xl mx-auto text-white/80 mb-10">
              {B.heroIntro}
            </p>
          </>
        )}

        <div
          className="rounded-2xl p-5 sm:p-6 text-left shadow-2xl mx-auto"
          style={{ backgroundColor: "#f3f1ea", color: "var(--navy-deep)" }}
        >
          <label htmlFor="p1-paste" className="block text-sm font-bold mb-3">
            {L.label}
          </label>
          <div className="relative">
            <textarea
              id="p1-paste"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={L.placeholder}
              rows={10}
              className="w-full text-sm sm:text-[15px] leading-6 p-4 pr-14 rounded-lg border bg-white/70 whitespace-pre-wrap resize-y focus:outline-none focus:ring-2 focus:ring-[var(--blue-bright)] focus:border-transparent"
              style={{ borderColor: "var(--border-cream)", color: "var(--navy-deep)" }}
            />
            {micStatus !== "unsupported" && (
              <button
                type="button"
                onClick={() => {
                  // Count mic taps; `action` lets GA4 isolate dictation starts
                  // (intent) from stops.
                  trackEvent("voice_input_click", {
                    action: micStatus === "listening" ? "stop" : "start",
                  });
                  toggleMic();
                }}
                aria-pressed={micStatus === "listening"}
                aria-label={micStatus === "listening" ? L.stopDictation : L.speak}
                title={micStatus === "listening" ? L.listeningTap : L.speak}
                className={`absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors ${
                  micStatus === "listening"
                    ? "text-white animate-pulse motion-reduce:animate-none"
                    : "bg-white border"
                }`}
                style={
                  micStatus === "listening"
                    ? { backgroundColor: "#ef4444" }
                    : { borderColor: "var(--border-cream)", color: "var(--navy-deep)" }
                }
              >
                <Mic className="h-5 w-5" aria-hidden />
              </button>
            )}
            {/* Announce listening state to screen readers (the red pulse is
                visual-only). */}
            <span className="sr-only" role="status" aria-live="polite">
              {micStatus === "listening" ? L.listening : ""}
            </span>
          </div>

          {/* Upload an itinerary file. Parsed in-browser; only the extracted
              text is dropped into the textarea above, the file is never sent. */}
          <div className="mt-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.xlsm,.docx,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleFile(f);
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void handleFile(f);
              }}
              onPointerEnter={() => setHovered(true)}
              onPointerLeave={() => {
                setHovered(false);
                setPressed(false);
              }}
              onPointerDown={() => setPressed(true)}
              onPointerUp={() => setPressed(false)}
              onPointerCancel={() => setPressed(false)}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-3 text-sm font-medium cursor-pointer transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-bright)] focus-visible:ring-offset-2"
              style={{
                borderColor:
                  dragOver || hovered || pressed ? "var(--blue-bright)" : "var(--border-cream)",
                backgroundColor: dragOver
                  ? "rgba(20,184,166,0.12)"
                  : hovered || pressed
                    ? "rgba(20,184,166,0.07)"
                    : "rgba(255,255,255,0.4)",
                boxShadow:
                  dragOver || hovered || pressed ? "0 2px 10px rgba(20,184,166,0.18)" : "none",
                transform: pressed ? "scale(0.99)" : "none",
                color: "var(--navy-deep)",
              }}
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> {L.reading}
                </>
              ) : uploadedName ? (
                <>
                  <FileUp className="w-4 h-4" aria-hidden /> {uploadedName} {L.loaded}
                </>
              ) : (
                <>
                  <FileUp className="w-4 h-4" aria-hidden /> {L.upload}
                </>
              )}
            </button>
            <p className="mt-2 text-[11px] text-[var(--slate-muted)] flex items-center gap-1.5">
              <Lock className="w-3 h-3 shrink-0" aria-hidden /> {L.privacy}
            </p>
            {uploadError && <p className="mt-1 text-xs text-red-600">{uploadError}</p>}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
            <p className="text-xs sm:text-sm text-[var(--slate-muted)] min-h-[1.25rem]">
              {error ?? (canSubmit ? L.ready : "")}
            </p>
            <button
              type="button"
              onClick={canSubmit ? handleStart : undefined}
              aria-disabled={!canSubmit}
              tabIndex={canSubmit ? 0 : -1}
              className={`inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full text-white transition-all bg-[var(--blue-bright)] ${
                canSubmit
                  ? "hover:bg-black cursor-pointer opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-bright)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  : "opacity-40 cursor-not-allowed"
              }`}
            >
              {L.assemble} <span aria-hidden>→</span>
            </button>
          </div>
        </div>

        {/* Cross-surface hook: the same trip planner is also a remote MCP
            connector, so people can plan inside ChatGPT or Claude and get real
            bookable links back. Quiet, left-aligned under the card so it never
            competes with the primary "Assemble my trip" CTA. */}
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-white/70">
          <span>{L.alsoWorks}</span>
          <span className="inline-flex items-center gap-1 font-medium text-white/90">
            <OpenAIIcon className="h-4 w-4" />
            ChatGPT
          </span>
          <span className="text-white/40">{L.and}</span>
          <span className="inline-flex items-center gap-1 font-medium text-white/90">
            <ClaudeIcon className="h-4 w-4" />
            Claude
          </span>
          <Link
            to="/connect"
            onClick={() => trackEvent("connect_link_click", { source: "input_card" })}
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 decoration-white/40 hover:decoration-white text-white transition-colors"
          >
            {L.connect} <span aria-hidden>→</span>
          </Link>
        </p>
      </section>
    </div>
  );
}

/* ---- Stage 2: Building (prototype assembling screen, real async) ---- */

function BuildingStage({ lang }: { lang: Lang }) {
  const B = builderT(lang);
  const STEPS = B.steps;
  const PROGRESS_MSGS = B.progressMsgs;
  // Generation takes ~30-60s; advance steps on a timer but never claim "done" —
  // the parent switches stage when the real response lands.
  const [activeStep, setActiveStep] = useState(0);
  const STEP_MS = 8000;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [STEPS.length]);

  const pct = ((activeStep + 1) / (STEPS.length + 1)) * 100;

  return (
    <div
      className="flex-1 w-full flex flex-col items-center justify-center px-6 py-16"
      style={{
        background: "radial-gradient(ellipse at top, #0a4a47 0%, #062d2a 65%, #041e1c 100%)",
        color: "#f2eee4",
      }}
    >
      <p
        className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] mb-4"
        style={{ color: "var(--blue-ice)" }}
      >
        {B.buildingKicker}
      </p>
      <h2
        className="text-4xl sm:text-5xl font-bold mb-8 text-center"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {B.buildingTitle}
      </h2>

      {/* Komo packs the bags while the AI works — a little life during the wait. */}
      <div className="ei-komo-wrap mb-10" aria-hidden="true">
        <img src="/komo-mascot.webp" alt="" className="ei-komo" />
        <span className="ei-komo-shadow" />
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2 sm:gap-3 w-full max-w-3xl mb-12">
        {STEPS.map((s, i) => {
          const isActive = i === activeStep;
          const isDone = i < activeStep;
          return (
            <div key={s.num} className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <div
                className="rounded-xl px-4 py-3 w-full sm:w-auto sm:min-w-[150px] text-center transition-all"
                style={{
                  backgroundColor: isActive ? "rgba(94, 234, 212, 0.18)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isActive ? "var(--blue-ice)" : "rgba(255,255,255,0.1)"}`,
                  boxShadow: isActive ? "0 0 24px rgba(94,234,212,0.35)" : undefined,
                  opacity: isDone ? 0.7 : 1,
                }}
              >
                <div
                  className="text-[10px] uppercase tracking-widest mb-1"
                  style={{ color: "var(--blue-ice)" }}
                >
                  {B.stepLabel} {s.num}
                </div>
                <div className="font-semibold text-sm">{s.title}</div>
                <div className="text-xs text-white/60 mt-0.5">{s.sub}</div>
              </div>
              {i < STEPS.length - 1 && <span className="hidden sm:inline text-white/40">›</span>}
            </div>
          );
        })}
      </div>

      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/60 mb-2">
          <span>{B.usuallyMinute}</span>
          <span>{Math.round(pct)}%</span>
        </div>
        <div
          className="h-2 w-full rounded-full overflow-hidden bg-white/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-label={B.buildingAria}
        >
          <div
            className="h-full transition-all duration-700"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, var(--blue-bright), var(--gold-warm))",
            }}
          />
        </div>
        <p
          className="text-center text-base sm:text-lg mt-4 text-white font-medium flex items-center justify-center gap-2"
          aria-live="polite"
        >
          <span
            className="inline-block w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--blue-ice)" }}
            aria-hidden
          />
          {PROGRESS_MSGS[activeStep]}
        </p>
      </div>
    </div>
  );
}

/* ---- Stage 3: Trip (prototype trip view, live data) ---- */

function TripStage({
  trip,
  matching,
  insights,
  prompt,
  onEdit,
  lang,
}: {
  trip: Trip;
  matching: boolean;
  insights: Insight[];
  prompt: string;
  onEdit: () => void;
  lang: Lang;
}) {
  const B = builderT(lang);
  const itemsByDay = new Map<number, ItineraryItem[]>();
  for (const item of trip.items) {
    itemsByDay.set(item.day, [...(itemsByDay.get(item.day) ?? []), item]);
  }
  // Real, post-generation stats for the trip header (counts, not fake demo data).
  const recommendedCount = trip.items.filter((i) => i.suggested).length;
  const bookableCount = trip.items.filter((i) => i.type === "bookable" && !i.suggested).length;
  const STATS = [
    { n: trip.days, label: B.statDays },
    { n: bookableCount, label: B.statExperiences },
    { n: recommendedCount, label: B.statRecommended },
    { n: insights.length, label: B.statInsights },
  ];

  // Day-by-day vs map. The Map tab is only offered when we can geolocate at
  // least one stop from the itinerary's locations.
  // Map shows core bookables only — recommended add-ons (suggested) are excluded.
  const stops = useMemo(() => tripStops(trip.items.filter((i) => !i.suggested)), [trip.items]);
  const [view, setView] = useState<"day" | "map">("day");

  // Map popup -> itinerary: switch to the day list and scroll to that day. The
  // map unmounts on the view change, so wait a beat for the day blocks to mount.
  const jumpToDay = (day: number) => {
    setView("day");
    window.setTimeout(() => {
      document
        .getElementById(`trip-day-${day}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  // Affiliate click fired from a map popup card, tagged source:"map" for
  // attribution. trackEvent handles GA4 (via gtag) + the dataLayer fallback.
  const bookFromMap = (exp: StopExperience) => {
    trackAffiliateClick(
      {
        partner: exp.partner,
        category: exp.category,
        price: exp.price,
        source: "map",
      },
      exp.deepLink,
    );
  };

  // Matched bookables start added (prototype's defaultAdded behavior).
  const [added, setAdded] = useState<Set<string>>(new Set());
  useEffect(() => {
    const next = new Set<string>();
    for (const [day, items] of itemsByDay) {
      items.forEach((item, i) => {
        if (item.matchStatus === "matched") next.add(`${day}-${i}`);
      });
    }
    setAdded(next);
    // Re-seed only when match results land, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matching]);

  const toggle = (key: string, item: ItineraryItem) => {
    setAdded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
        trackEvent("add_to_trip", {
          item_name: item.title,
          platform: item.partner ? PLATFORM_NAME[item.partner] : undefined,
          price: item.price,
        });
      }
      return next;
    });
  };

  const totals = (() => {
    let count = 0;
    let total = 0;
    for (const [day, items] of itemsByDay) {
      items.forEach((item, i) => {
        if (!added.has(`${day}-${i}`)) return;
        count += 1;
        if (item.price !== undefined) total += item.price;
      });
    }
    return { count, total: Math.round(total) };
  })();

  // P1 conversion CTA: one button, "Save & Download" — the lead-capture
  // moment. Signed in: save to the account and start the PDF in one click.
  // Signed out: open the signup modal (Google or email); the built trip is
  // stashed so it survives the auth round-trip, then save + download finish
  // automatically on return. The PDF embeds every booking link as a real
  // clickable annotation, so affiliate tracking travels with the file.
  const { user, loading: userLoading } = useUser();
  const [saving, setSaving] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const stashTrip = () => {
    window.localStorage.setItem(
      PENDING_TRIP_KEY,
      JSON.stringify({ trip, insights, added: [...added], prompt }),
    );
  };

  const editItinerary = () => {
    trackEvent("edit_itinerary_click", {
      items_added: totals.count,
      estimated_total: totals.total,
      signed_in: !!user,
    });
    onEdit();
  };

  const saveAndDownload = async () => {
    trackEvent("download_itinerary_click", {
      items_added: totals.count,
      estimated_total: totals.total,
      signed_in: !!user,
    });
    // While the public login UI is off, a signed-out visitor gets the PDF
    // straight away instead of hitting a signup wall they cannot clear.
    if (!user && PUBLIC_AUTH_UI) {
      stashTrip();
      setAuthOpen(true);
      return;
    }
    if (!user) {
      downloadItineraryPdf(trip, added, insights, lang).catch(() => toast.error(B.pdfFailed));
      return;
    }
    setSaving(true);
    try {
      await saveTrip({ trip, insights, added, prompt });
      toast.success(B.savedDownloading);
    } catch {
      // The PDF is still worth having even if the save hiccups.
      toast.error(B.saveFailedDownloading);
    } finally {
      setSaving(false);
    }
    downloadItineraryPdf(trip, added, insights, lang).catch(() => toast.error(B.pdfFailed));
  };

  return (
    <div
      className="flex-1 w-full"
      style={{ backgroundColor: "#faf9f5", color: "var(--navy-deep)" }}
    >
      <header className="mx-auto max-w-7xl px-4 sm:px-6 pt-4 pb-8 sm:py-5 flex items-center gap-2">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--navy-deep)] hover:underline px-1.5 sm:px-2 py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden />
          {B.edit}
          <span className="hidden sm:inline">{B.editSuffix}</span>
        </button>
      </header>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] mb-2 flex items-center gap-2"
              style={{ color: "var(--teal-link)" }}
            >
              {matching ? (
                <>
                  {/* Komo keeps working while live prices are still resolving. */}
                  <img src="/komo-mascot.webp" alt="" className="ei-komo-sm" aria-hidden="true" />
                  {B.matchingKicker}
                </>
              ) : (
                B.readyKicker
              )}
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold mb-2"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {trip.title}
            </h1>
            <p className="text-sm text-[var(--slate-muted)] max-w-2xl">{trip.summary}</p>

            {/* Real trip stats (post-generation), styled like the prototype's
              assembling counters but with true numbers. */}
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div
                    className="text-3xl sm:text-4xl font-bold leading-none"
                    style={{ fontFamily: "var(--font-sans)", color: "var(--navy-deep)" }}
                  >
                    {s.n}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-[var(--slate-muted)] mt-1.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {stops.length > 0 && (
            <div
              className="inline-flex shrink-0 rounded-full p-1 border bg-white text-sm"
              style={{ borderColor: "var(--border-cream)" }}
            >
              {(["day", "map"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setView(v);
                    if (v === "map") trackEvent("trip_map_view");
                  }}
                  className={`px-4 py-1.5 rounded-full transition-colors ${
                    view === v
                      ? "bg-[var(--navy-deep)] text-white"
                      : "text-[var(--slate-muted)] hover:text-[var(--navy-deep)]"
                  }`}
                >
                  {v === "day" ? B.viewDay : B.viewMap}
                </button>
              ))}
            </div>
          )}
        </div>

        {stops.length > 0 && view === "map" ? (
          <div className="mx-auto max-w-4xl">
            <Suspense
              fallback={
                <div
                  className="rounded-2xl border h-80 flex items-center justify-center text-sm text-[var(--slate-muted)]"
                  style={{ borderColor: "var(--border-cream)", background: "#eaf2ee" }}
                >
                  {B.loadingMap}
                </div>
              }
            >
              <TripMap stops={stops} onJump={jumpToDay} onBook={bookFromMap} lang={lang} />
            </Suspense>
          </div>
        ) : (
          <>
            <div className="space-y-12">
              {[...itemsByDay.keys()]
                .sort((a, b) => a - b)
                .map((day) => (
                  <div id={`trip-day-${day}`} key={day} className="scroll-mt-24">
                    <DayBlock
                      day={day}
                      items={itemsByDay.get(day)!}
                      insights={insights.filter((ins) => ins.day === day)}
                      added={added}
                      onToggle={toggle}
                      lang={lang}
                    />
                  </div>
                ))}
            </div>

            {/* The last card before Save & Download: travel insurance (EKTA). */}
            <InsuranceCard lang={lang} />
          </>
        )}
      </section>

      {/* Sticky totals + CTA bar: pins to the bottom of the viewport while the
          traveller scrolls the itinerary, then settles at the end. Stays in flow
          (sticky, not fixed) so the embedded homepage variant doesn't overlap the
          footer. While prices are still resolving (matching) the bar is LOCKED: the
          estimated total isn't final yet and the PDF would be incomplete, so
          Save & Download stays disabled until matching finishes. */}
      <div className="sticky bottom-3 sm:bottom-4 z-30 mx-auto max-w-6xl px-4 sm:px-6 pb-6 pt-2">
        <div
          className="rounded-2xl border bg-white px-4 py-3 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-2 sm:gap-4 shadow-[0_8px_30px_-8px_rgba(6,45,42,0.35)]"
          style={{ borderColor: "var(--border-cream)" }}
        >
          <div className="text-xs sm:text-sm">
            <span className="font-semibold">{B.experiencesAdded(totals.count)}</span>
            <span className="text-[var(--slate-muted)] mx-3">·</span>
            <span className="text-[var(--slate-muted)]">{B.estimatedTotal}</span>
            <span
              className="font-bold text-xl"
              style={{ fontFamily: "var(--font-sans)", color: "var(--navy-deep)" }}
            >
              ${totals.total}
            </span>
            {matching && (
              <span className="ml-3 text-xs text-[var(--slate-muted)] inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "var(--teal-link)" }}
                  aria-hidden
                />
                {B.stillUpdating}
              </span>
            )}
          </div>
          <div className="flex w-full sm:w-auto items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={editItinerary}
              disabled={saving}
              className="inline-flex items-center gap-2 whitespace-nowrap font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-[var(--navy-deep)] text-[var(--navy-deep)] bg-transparent hover:bg-[var(--navy-deep)] hover:text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden /> {B.edit}
            </button>
            <button
              type="button"
              onClick={saveAndDownload}
              disabled={userLoading || saving || matching}
              className="inline-flex items-center gap-2 flex-1 sm:flex-none justify-center whitespace-nowrap font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-full text-white bg-[var(--blue-bright)] hover:bg-black transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {matching ? (
                <>
                  <Lock className="w-4 h-4" aria-hidden /> {B.finalizingPrices}
                </>
              ) : saving ? (
                B.saving
              ) : (
                <>
                  {B.saveDownload} <span aria-hidden>↓</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <AuthSaveModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        onBeforeAuth={stashTrip}
        lang={lang}
      />
    </div>
  );
}

// The closing card of every trip: travel insurance (EKTA affiliate). Optional
// but highly recommended. Soft mint panel (not the cream of the insight cards)
// so it ties to the teal shield + CTA and reads as "protection / trust".
function InsuranceCard({ lang }: { lang: Lang }) {
  const B = builderT(lang);
  return (
    <div
      className="mt-12 rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
      style={{ borderColor: "#cfe8e1", backgroundColor: "#e9f5f1" }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: "#ffffff" }}
      >
        <ShieldCheck className="w-6 h-6" style={{ color: "var(--teal-link)" }} aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <span
          className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-1.5"
          style={{ backgroundColor: "#ffffff", color: "var(--teal-link)" }}
        >
          {B.insuranceKicker}
        </span>
        <h3 className="font-bold text-lg">{B.insuranceTitle}</h3>
        <p className="text-sm text-[var(--slate-muted)] mt-1 max-w-2xl">{B.insuranceBody}</p>
      </div>
      <a
        href={EKTA_INSURANCE_URL}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={fireInsuranceClick}
        className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm shrink-0 transition-all hover:-translate-y-0.5 hover:brightness-110"
        style={{ backgroundColor: "var(--blue-bright)" }}
      >
        {B.insuranceCta} <ExternalLink className="w-4 h-4" aria-hidden />
      </a>
    </div>
  );
}

// Woven into the day blocks like the prototype's self-guided cards: same
// dashed-card anatomy (round icon, uppercase kicker, bold title, muted body).
function InsightCard({ insight, lang }: { insight: Insight; lang: Lang }) {
  const label = INSIGHT_LABEL[insight.label] ?? INSIGHT_LABEL.local_knowledge;
  return (
    <div
      className="flex items-start gap-4 p-4 rounded-xl border border-dashed"
      style={{ borderColor: "var(--border-cream)", backgroundColor: "#fbf2dd" }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: "var(--cream)" }}
      >
        <Lightbulb className="w-5 h-5" style={{ color: "var(--teal-link)" }} aria-hidden />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span
            className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
            style={{ backgroundColor: label.bg, color: label.fg }}
          >
            {builderT(lang)[label.key]}
          </span>
        </div>
        <h3 className="font-bold text-base">{insight.destination}</h3>
        <p className="text-sm text-[var(--slate-muted)] mt-1">{insight.tip}</p>
      </div>
    </div>
  );
}

function DayBlock({
  day,
  items,
  insights,
  added,
  onToggle,
  lang,
}: {
  day: number;
  items: ItineraryItem[];
  insights: Insight[];
  added: Set<string>;
  onToggle: (key: string, item: ItineraryItem) => void;
  lang: Lang;
}) {
  const B = builderT(lang);
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <div
          className="rounded-xl px-3 py-2 text-center text-white shrink-0"
          style={{ backgroundColor: "var(--navy-deep)" }}
        >
          <div className="text-[10px] uppercase tracking-widest opacity-70">{B.day}</div>
          <div
            className="text-xl font-bold leading-none"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {day}
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-sans)" }}>
            {items[0]?.location ?? B.dayN(day)}
          </h2>
        </div>
        <div
          className="flex-1 border-t hidden sm:block"
          style={{ borderColor: "var(--border-cream)" }}
        />
      </div>

      <div className="space-y-5">
        {SLOT_ORDER.map((slot) => {
          // Keep each item's ORIGINAL index so add-to-trip keys stay stable.
          const inSlot = items
            .map((item, i) => ({ item, i }))
            .filter(({ item }) => (item.time ?? "Morning") === slot);
          if (inSlot.length === 0) return null;
          return (
            <div key={slot} className="space-y-3">
              <p
                className="text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ color: "var(--slate-muted)" }}
              >
                {slotLabel(slot, lang)}
              </p>
              {inSlot.map(({ item, i }) => (
                <ItemCard
                  key={`${day}-${i}`}
                  item={item}
                  added={added.has(`${day}-${i}`)}
                  onToggle={() => onToggle(`${day}-${i}`, item)}
                  lang={lang}
                />
              ))}
            </div>
          );
        })}
        {insights.map((insight, i) => (
          <InsightCard key={`ins-${day}-${i}`} insight={insight} lang={lang} />
        ))}
      </div>
    </div>
  );
}

function ItemCard({
  item,
  added,
  onToggle,
  lang,
}: {
  item: ItineraryItem;
  added: boolean;
  onToggle: () => void;
  lang: Lang;
}) {
  const B = builderT(lang);
  // Informational items use the prototype's dashed "self-guided" card.
  if (item.type === "informational") {
    const isTransport = item.category === "on_demand_transport";
    return (
      <div
        className="flex items-start gap-4 p-4 rounded-xl border border-dashed"
        style={{ borderColor: "var(--border-cream)" }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "var(--cream)" }}
        >
          {isTransport ? (
            <Info className="w-5 h-5" style={{ color: "var(--teal-link)" }} aria-hidden />
          ) : (
            <Footprints className="w-5 h-5" style={{ color: "var(--teal-link)" }} aria-hidden />
          )}
        </div>
        <div>
          <p
            className="text-[10px] uppercase tracking-widest font-semibold mb-1"
            style={{ color: "var(--teal-link)" }}
          >
            {isTransport ? B.onTheSpot : B.goodToKnow}
            {item.time ? ` · ${slotLabel(item.time, lang)}` : ""}
          </p>
          <h3 className="font-bold text-base">{item.title}</h3>
          <p className="text-sm text-[var(--slate-muted)] mt-1">{item.description}</p>
        </div>
      </div>
    );
  }

  const platform = item.partner ? PLATFORM_NAME[item.partner] : undefined;
  const matched = item.matchStatus === "matched" && item.deepLink;
  const pending = item.matchStatus === "pending";
  // An eSIM is bought, not booked.
  const isEsim = item.category === "esim";
  const noMatch = noMatchReasonLabel(item.noMatchReason ?? B.notBookable, lang);

  return (
    <div
      className={`p-3 sm:p-4 rounded-xl border transition-all ${
        added ? "ring-2 ring-[var(--blue-bright)]" : ""
      }`}
      style={{
        borderColor: "var(--border-cream)",
        backgroundColor: item.suggested ? "#fbf2dd" : "white",
      }}
    >
      <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[140px_1fr_auto] gap-3 sm:gap-4">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden flex items-center justify-center">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            (() => {
              const thumb = CATEGORY_THUMB[item.category] ?? DEFAULT_THUMB;
              return (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-2 text-white text-center"
                  style={{ background: thumb.grad }}
                >
                  <thumb.Icon className="w-6 h-6 opacity-90" aria-hidden />
                  <span className="text-[10px] font-medium leading-tight opacity-90 line-clamp-2 hidden sm:block">
                    {item.location}
                  </span>
                </div>
              );
            })()
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
            {item.suggested && (
              <span
                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: "#b58a3a" }}
              >
                <Sparkles className="w-3 h-3" aria-hidden /> {B.recommended}
              </span>
            )}
            {matched && item.partner && (
              <span
                className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded text-white"
                style={{ backgroundColor: PARTNER_COLOR[item.partner] ?? "var(--navy-deep)" }}
              >
                ● {PARTNER_LABEL[item.partner] ?? item.partner}
              </span>
            )}
            {pending && (
              <span
                className="text-[10px] font-semibold uppercase tracking-wider animate-pulse"
                style={{ color: "var(--teal-link)" }}
              >
                {B.matching}
              </span>
            )}
          </div>

          <h3
            className="font-bold text-sm sm:text-lg leading-snug break-words"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {item.title}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--slate-muted)] mt-1.5 sm:mt-2">
            {item.description}
          </p>
          <p className="text-xs text-[var(--slate-muted)] mt-1">📍 {item.location}</p>
        </div>

        <div className="hidden sm:flex flex-col items-end justify-between gap-2 text-right">
          {matched ? (
            <>
              <div>
                {item.price !== undefined ? (
                  <>
                    {lang === "id" && (
                      <span className="text-xs text-[var(--slate-muted)] mr-1">{B.from}</span>
                    )}
                    <span
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-sans)", color: "var(--navy-deep)" }}
                    >
                      {item.currency === "USD" || !item.currency ? "$" : `${item.currency} `}
                      {item.price}
                    </span>
                    {lang !== "id" && (
                      <span className="text-xs text-[var(--slate-muted)] ml-1">{B.from}</span>
                    )}
                  </>
                ) : (
                  <span className="text-xs text-[var(--slate-muted)]">{B.seePrice}</span>
                )}
              </div>
              {/* Book is the conversion — the loud, colored, primary CTA. */}
              <a
                href={item.deepLink}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={() => fireAffiliateClick(item)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110"
                style={{ backgroundColor: "var(--blue-bright)" }}
              >
                {B.bookNowOn(isEsim, platform ?? "")}{" "}
                <ExternalLink className="w-4 h-4" aria-hidden />
              </a>
              {/* Add-to-trip is the quiet secondary (drives the PDF contents). */}
              <button
                type="button"
                onClick={onToggle}
                className={`text-xs font-semibold transition-colors ${
                  added
                    ? "text-[var(--teal-link)]"
                    : "text-[var(--slate-muted)] hover:text-[var(--navy-deep)]"
                }`}
              >
                {added ? B.added : B.addToTrip}
              </button>
            </>
          ) : pending ? (
            <div className="flex flex-col items-end gap-2">
              <div
                className="h-7 w-20 rounded animate-pulse"
                style={{ backgroundColor: "#e6dfd0" }}
              />
              <div
                className="h-9 w-28 rounded-full animate-pulse"
                style={{ backgroundColor: "#e6dfd0" }}
              />
            </div>
          ) : (
            <span className="max-w-[11rem] text-xs text-[var(--slate-muted)]">{noMatch}</span>
          )}
        </div>
      </div>

      {/* Mobile-only price + CTA */}
      <div className="sm:hidden mt-3 pt-3 border-t" style={{ borderColor: "var(--border-cream)" }}>
        {matched ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <div>
                {item.price !== undefined && (
                  <span
                    className="text-xl font-bold"
                    style={{ fontFamily: "var(--font-sans)", color: "var(--navy-deep)" }}
                  >
                    {item.currency === "USD" || !item.currency ? "$" : `${item.currency} `}
                    {item.price}
                  </span>
                )}
              </div>
              <a
                href={item.deepLink}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={() => fireAffiliateClick(item)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm"
                style={{ backgroundColor: "var(--blue-bright)" }}
              >
                {B.bookOn(isEsim, platform ?? "")} <ExternalLink className="w-4 h-4" aria-hidden />
              </a>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className={`mt-2 text-xs font-semibold ${
                added ? "text-[var(--teal-link)]" : "text-[var(--slate-muted)]"
              }`}
            >
              {added ? B.added : B.addToTrip}
            </button>
          </>
        ) : pending ? (
          <div
            className="h-9 w-full rounded-full animate-pulse"
            style={{ backgroundColor: "#e6dfd0" }}
          />
        ) : (
          <p className="text-xs text-[var(--slate-muted)]">{noMatch}</p>
        )}
      </div>
    </div>
  );
}
