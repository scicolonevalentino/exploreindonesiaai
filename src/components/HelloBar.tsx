import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import {
  chromeT,
  enArticleTwinLinksActive,
  langFromPath,
  tripPath,
  type ChromeDict,
  type Lang,
} from "@/lib/i18n";
import { useUser } from "@/lib/supabase/useUser";
import { PUBLIC_AUTH_UI } from "@/lib/public-auth-ui";

export function HelloBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  // English twin slug of the Indonesian article being shown, if any.
  // Indonesian twin slug of the English article being shown, if any.
  const idTwinSlug = useRouterState({
    select: (s) => {
      const m = s.matches.find((x) => x.routeId === "/trips/$slug");
      const d = m?.loaderData as { idTwinSlug?: string | null } | undefined;
      return d?.idTwinSlug ?? null;
    },
  });
  const enTwinSlug = useRouterState({
    select: (s) => {
      const m = s.matches.find((x) => x.routeId === "/id/trips/$slug");
      const d = m?.loaderData as { enTwinSlug?: string | null } | undefined;
      return d?.enTwinSlug ?? null;
    },
  });
  const lang = langFromPath(pathname);
  const c = chromeT(lang);
  const barRef = useRef<HTMLDivElement>(null);

  // The prototype page has its own dedicated feedback bar, hide the global one
  // there. Also hidden on the trip-builder/auth surfaces: a "get early access"
  // waitlist bar makes no sense where the user is already using the product.
  const hidden = ["/prototype", "/p1", "/id/p1", "/login", "/account"].includes(pathname);

  /*
   * Publish this bar's height as --hellobar-h so other sticky elements can park
   * BELOW it instead of underneath it. The bar is `sticky top-0 z-50`; anything
   * else that sticks at top-0 (the /trips filter bar did) gets painted over by
   * it. The height is measured rather than hard-coded because it changes with
   * the viewport — the copy reflows, and the CTA pill wraps — so a fixed offset
   * would be wrong at some widths. Set to 0 on the routes that hide the bar.
   */
  useEffect(() => {
    const root = document.documentElement;
    const el = barRef.current;
    if (!el) {
      root.style.setProperty("--hellobar-h", "0px");
      return;
    }
    const write = () => root.style.setProperty("--hellobar-h", `${el.offsetHeight}px`);
    write();
    const observer = new ResizeObserver(write);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.setProperty("--hellobar-h", "0px");
    };
  }, [hidden]);

  if (hidden) return null;

  // The bar always drives to the live trip builder. On the product homepage
  // ("/" or "/p1-home") it scrolls to the embedded builder (#try-it); on every
  // other page it links to the homepage, where the builder lives.
  const isProductHome = pathname === "/" || pathname === "/p1-home" || pathname === "/id";
  // The two listings share their filters, so switching language keeps them.
  const isListing = pathname === "/trips" || pathname === "/id/trips";
  const switchHref =
    languageSwitchHref(pathname, enTwinSlug, idTwinSlug) + (isListing ? searchStr : "");

  const scrollToBuilder = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("try-it");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // The builder is lazy-loaded: keep trying for a few seconds until its
      // textarea exists, then focus it.
      let tries = 0;
      const focusWhenReady = () => {
        const ta = el.querySelector<HTMLTextAreaElement>("textarea");
        if (ta) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          ta.focus({ preventScroll: true });
        } else if (++tries < 20) window.setTimeout(focusWhenReady, 250);
      };
      window.setTimeout(focusWhenReady, 600);
    }
  };

  const ctaClass =
    "group ml-2 inline-flex items-center gap-1.5 whitespace-nowrap font-bold text-[var(--navy-deep)] bg-white hover:bg-[var(--navy-deep)] hover:text-white focus-visible:bg-[var(--navy-deep)] focus-visible:text-white shadow-sm hover:shadow-md transition-all px-3 sm:px-4 py-1.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--blue-bright)]";

  return (
    <div
      ref={barRef}
      role="region"
      aria-label={c.barAria}
      className="sticky top-0 z-50 w-full text-white text-xs sm:text-sm"
      style={{
        backgroundColor: "var(--blue-bright)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
        boxShadow: "0 1px 12px rgba(20,184,166,0.35)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5 relative flex items-center justify-between sm:justify-center gap-2 sm:gap-3">
        {/* EN/ID switch: only on pages with a counterpart (home, listing, Indonesian
            articles). English article pages return null here, so their HTML is unchanged. */}
        <LanguageSwitch
          current={lang}
          href={switchHref}
          compact
          className="shrink-0 sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2"
        />
        <p className="min-w-0 text-center leading-snug font-medium">
          {/* Decorative lead-in: desktop only. On mobile it's dropped so the CTA
              and the auth links fit a phone width without overlapping. */}
          <span className="hidden sm:inline">{c.barLead}</span>
          {isProductHome ? (
            <a
              href="#try-it"
              onClick={scrollToBuilder}
              aria-label={c.assembleJumpAria}
              className={ctaClass}
            >
              {c.assemble}
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          ) : (
            <Link
              to={lang === "id" ? "/id" : "/"}
              hash={lang === "id" ? "try-it" : undefined}
              aria-label={c.assembleGoAria}
              className={ctaClass}
            >
              {c.assemble}
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          )}
        </p>

        {/* Auth entry points, top right. Rendered as a child component so that
            with PUBLIC_AUTH_UI off nothing in the always-mounted site shell
            touches useUser() — and therefore no Supabase browser client is
            constructed on every page. */}
        {PUBLIC_AUTH_UI && <AccountNav c={c} />}
      </div>
    </div>
  );
}

// Only mounted while PUBLIC_AUTH_UI is on — see src/lib/public-auth-ui.ts.
function AccountNav({ c }: { c: ChromeDict }) {
  const { user, loading } = useUser();

  // Skipped while auth state loads, to avoid a login→my-trips flicker for
  // signed-in visitors.
  if (loading) return null;

  return (
    <nav
      aria-label={c.accountAria}
      className="shrink-0 flex items-center gap-2 sm:gap-3 sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2"
    >
      {user ? (
        <Link
          to="/account"
          className="inline-flex items-center gap-1 font-bold bg-white text-[var(--navy-deep)] hover:bg-black hover:text-white transition-colors px-3 py-1 rounded-full"
        >
          {c.myTrips}
        </Link>
      ) : (
        <>
          <Link
            to="/login"
            className="hidden sm:inline font-semibold text-white/90 hover:text-white underline-offset-2 hover:underline"
          >
            {c.logIn}
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1 font-bold bg-white text-[var(--navy-deep)] hover:bg-black hover:text-white transition-colors px-3 py-1 rounded-full"
          >
            {c.signUp}
          </Link>
        </>
      )}
    </nav>
  );
}

/**
 * Where the EN/ID switch points from a given page. Every page gets a switch:
 * pages with a twin go to it, the others go to the other language's home, so
 * a visitor can always get back to the language they came from.
 */
function languageSwitchHref(
  pathname: string,
  enTwinSlug: string | null,
  idTwinSlug: string | null,
): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return "/id";
  if (p === "/id") return "/";
  if (p === "/trips") return "/id/trips";
  if (p === "/id/trips") return "/trips";
  if (p.startsWith("/id/trips/")) return enTwinSlug ? tripPath("en", enTwinSlug) : "/trips";
  if (p.startsWith("/trips/")) return idTwinSlug ? tripPath("id", idTwinSlug) : "/id/trips";
  return p === "/id" || p.startsWith("/id/") ? "/" : "/id";
}
