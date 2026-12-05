// Ask Komo chat launcher (Camille white-label) + Camille Ambient pretrip planner.
//
// Path decisions run on every client-side navigation (not once at first load):
// - Komo chat: hidden on the trip builder (/p1, /p1-home), on legal pages, and
//   while the embedded builder shows a trip (it would cover the totals bar).
//   It is functional and sets no cookies, but its floating bar covers the
//   cookie banner buttons on mobile, so it only loads once the visitor has made
//   a consent decision (any decision, accept or reject).
// - Pretrip planner: rule in src/lib/pretrip-rule.ts (landing-page only until
//   2026-12-25 because of experiment lock E-20261126-03; per route after). It
//   mounts into [data-camille-pretrip] and no-ops elsewhere; not consent-gated.
// Each script is injected at most once per page load; visibility is toggled
// per route with a class on <html>.

import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { hasConsentDecision, onConsentChange } from "@/lib/consent";
import { shouldLoadPretrip } from "@/lib/pretrip-rule";

const HIDE_CLASS = "ei-hide-komo";
// Set by the trip builder while a trip is shown (see P1Page).
const BUILDER_CLASS = "ei-builder-active";
const BANNER_SELECTOR = '[role="dialog"][aria-label="Cookie preferences"]';
const LABEL = "Open the ExploreIndonesia travel assistant chat";

function stripLang(p: string): string {
  return p === "/id" ? "/" : p.startsWith("/id/") ? p.slice(3) : p;
}

function chatAllowed(pathname: string): boolean {
  const p = stripLang(pathname);
  return !(
    p === "/p1" ||
    p === "/id/p1" ||
    p === "/p1-home" ||
    p.startsWith("/privacy") ||
    p.startsWith("/terms")
  );
}

function injectScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  s.setAttribute("data-expert", "exploreindonesia");
  (document.body || document.head).appendChild(s);
}

// Give the third-party launcher button an accessible name and type.
function labelLauncher(): () => void {
  const fix = (b: HTMLElement) => {
    if (b.getAttribute("aria-label") !== LABEL) b.setAttribute("aria-label", LABEL);
    if (b.getAttribute("type") !== "button") b.setAttribute("type", "button");
    const img = b.querySelector("img");
    if (img && !img.getAttribute("alt")) img.setAttribute("alt", LABEL);
  };
  let attrObs: MutationObserver | null = null;
  const attach = (b: HTMLElement) => {
    fix(b);
    attrObs = new MutationObserver(() => fix(b));
    attrObs.observe(b, { attributes: true, attributeFilter: ["aria-label", "type"] });
  };
  const existing = document.getElementById("launcher");
  let treeObs: MutationObserver | null = null;
  if (existing) attach(existing);
  else {
    treeObs = new MutationObserver(() => {
      const b = document.getElementById("launcher");
      if (b) {
        treeObs?.disconnect();
        attach(b);
      }
    });
    treeObs.observe(document.documentElement, { childList: true, subtree: true });
  }
  return () => {
    treeObs?.disconnect();
    attrObs?.disconnect();
  };
}

export function CamilleWidgets() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // First-landing path, captured once (see pretrip-rule.ts for why it matters).
  const landing = useRef(pathname);
  const [decided, setDecided] = useState(false);

  useEffect(() => {
    setDecided(hasConsentDecision());
    return onConsentChange(() => setDecided(true));
  }, []);

  // Load the chat once (after consent decision, on an allowed page).
  const [chatLoaded, setChatLoaded] = useState(false);
  useEffect(() => {
    if (chatLoaded || !decided || !chatAllowed(pathname)) return;
    injectScript("https://www.camille.travel/embed.js");
    setChatLoaded(true);
  }, [chatLoaded, decided, pathname]);

  useEffect(() => {
    if (!chatLoaded) return;
    return labelLauncher();
  }, [chatLoaded]);

  // The cookie banner (or its Customize panel, reopened from the footer) must
  // never sit under the Komo bubble: hide Komo while that dialog is mounted.
  const [bannerOpen, setBannerOpen] = useState(false);
  useEffect(() => {
    const check = () => setBannerOpen(!!document.querySelector(BANNER_SELECTOR));
    check();
    const mo = new MutationObserver(check);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  // Per-route visibility of the chat.
  useEffect(() => {
    document.documentElement.classList.toggle(
      HIDE_CLASS,
      !decided || bannerOpen || !chatAllowed(pathname),
    );
  }, [decided, bannerOpen, pathname]);

  useEffect(() => {
    if (shouldLoadPretrip(pathname, landing.current)) {
      injectScript("https://www.camille.travel/pretrip.js");
    }
  }, [pathname]);

  return (
    <style>{`html.${HIDE_CLASS} [data-camille-floating], html.${HIDE_CLASS} #launcher, html.${BUILDER_CLASS} [data-camille-floating], html.${BUILDER_CLASS} #launcher { display: none !important; }`}</style>
  );
}
