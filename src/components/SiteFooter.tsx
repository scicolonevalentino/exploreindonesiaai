import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Instagram } from "lucide-react";
import { DESTINATION_CONTENT } from "@/data/destinations";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { sendContactMessage } from "@/lib/contact.functions";
import { PUBLIC_AUTH_UI } from "@/lib/public-auth-ui";
import { sanityClient } from "@/lib/sanity";
import { SITE_SETTINGS_QUERY, type SiteSettings } from "@/lib/sanity-queries";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { openCookieSettings } from "@/lib/consent";
import { chromeT, destinationName, type ChromeDict } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";

function useSiteSettings() {
  return useQuery({
    queryKey: ["sanity", "siteSettings"],
    queryFn: () => sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY),
    staleTime: 5 * 60_000,
  });
}

const EMAIL_RE =
  /^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

function validateEmail(raw: string, c: ChromeDict): string | null {
  const value = raw.trim();
  if (!value) return c.errEmpty;
  if (value.length > 254) return c.errEmailLong;
  const [local, domain, ...rest] = value.split("@");
  if (!local || !domain || rest.length > 0) return c.errAt;
  if (local.length > 64) return c.errLocal;
  if (!EMAIL_RE.test(value)) return c.errEmail;
  return null;
}

function FooterBar() {
  const lang = useLang();
  const c = chromeT(lang);
  const { data: settings } = useSiteSettings();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [touched, setTouched] = useState<{ name: boolean; email: boolean; msg: boolean }>({
    name: false,
    email: false,
    msg: false,
  });
  const mountedAtRef = useRef<number>(Date.now());
  const send = useServerFn(sendContactMessage);

  useEffect(() => {
    if (open) mountedAtRef.current = Date.now();
  }, [open]);

  const reset = () => {
    setName("");
    setContactEmail("");
    setMsg("");
    setWebsite("");
    setStatus("idle");
    setErrorMsg("");
    setTouched({ name: false, email: false, msg: false });
  };

  const nameError = (() => {
    const v = name.trim();
    if (!v) return c.errName;
    if (v.length > 100) return c.errNameLong;
    return null;
  })();
  const emailError = validateEmail(contactEmail, c);
  const msgError = (() => {
    const m = msg.trim();
    if (m.length < 10) return c.errMsgShort;
    if (m.length > 2000) return c.errMsgLong;
    return null;
  })();
  const validate = () => nameError ?? emailError ?? msgError;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading" || status === "done") return;
    setTouched({ name: true, email: true, msg: true });
    const v = validate();
    if (v) {
      setStatus("error");
      setErrorMsg(v);
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      await send({
        data: {
          name: name.trim(),
          email: contactEmail.trim(),
          message: msg.trim(),
          website,
          elapsedMs: Date.now() - mountedAtRef.current,
        },
      });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      const raw = err instanceof Error ? err.message : "";
      setErrorMsg(/too many/i.test(raw) ? c.errTooMany : c.errSend);
    }
  };

  return (
    <footer
      className="w-full px-6 py-12 border-t"
      style={{ backgroundColor: "var(--navy-mid)", borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <a
            href={lang === "id" ? "/id" : "/"}
            aria-label={lang === "id" ? "Beranda exploreindonesia.ai" : "exploreindonesia.ai home"}
            className="inline-block"
          >
            <Logo className="text-xl sm:text-2xl" />
          </a>
          <p className="mt-3 text-sm text-white/75">{c.footerTagline}</p>
        </div>

        {/* Mobile: 2-col grid so Plan + Quick Links sit side by side (Explore spans
            the full width above them) instead of stacking with dead space on the
            right. sm+ reverts to the original wrapped flex row. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:flex-row sm:flex-wrap sm:gap-x-16 lg:gap-x-24 text-sm">
          <nav aria-label={c.exploreAria} className="col-span-2 sm:col-auto">
            <p className="font-semibold text-white mb-4">{c.explore}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {DESTINATION_CONTENT.map((d) => (
                <li key={d.slug}>
                  <a
                    href={`/destinations/${d.slug}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {destinationName(d.slug, d.name, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={c.planAria}>
            <p className="font-semibold text-white mb-4">{c.plan}</p>
            <ul className="space-y-2.5">
              <li>
                {/* noindex page: rel=nofollow so a site-wide link doesn't point
                    crawlers at something that can never rank. */}
                <a
                  href={lang === "id" ? "/id/p1" : "/p1"}
                  rel="nofollow"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  {c.tripPlanner}
                </a>
              </li>
              <li>
                <a href="/connect" className="text-white/75 hover:text-white transition-colors">
                  {c.useInAi}
                </a>
              </li>
              <li>
                <a
                  href={lang === "id" ? "/id/trips" : "/trips"}
                  className="text-white/75 hover:text-white transition-colors"
                >
                  {c.allItineraries}
                </a>
              </li>
              <li>
                <a
                  href="/destinations"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  {c.allDestinations}
                </a>
              </li>
              <li>
                <a href="/transport" className="text-white/75 hover:text-white transition-colors">
                  {c.gettingAround}
                </a>
              </li>
              {PUBLIC_AUTH_UI && (
                <li>
                  {/* noindex page, see above. */}
                  <a
                    href="/account"
                    rel="nofollow"
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {c.myAccount}
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-label={c.quickAria}>
            <p className="font-semibold text-white mb-4">{c.quickLinks}</p>
            <ul className="space-y-2.5">
              {lang === "en" && (
                <li>
                  <a
                    href="/visa-guide"
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {c.visaGuide}
                  </a>
                </li>
              )}
              <li>
                <a
                  href="/indonesia-travel-costs"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  {c.travelCosts}
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-white/75 hover:text-white transition-colors">
                  {c.privacy}
                </a>
              </li>
              <li>
                <a href="/terms" className="text-white/75 hover:text-white transition-colors">
                  {c.terms}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCookieSettings()}
                  className="text-white/75 hover:text-white transition-colors"
                >
                  {c.cookieSettings}
                </button>
              </li>
              <li>
                <Dialog
                  open={open}
                  onOpenChange={(o) => {
                    setOpen(o);
                    if (!o) reset();
                  }}
                >
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      {c.contact}
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    {status === "done" ? (
                      <>
                        <DialogHeader>
                          <DialogTitle className="sr-only">{c.msgSent}</DialogTitle>
                          <DialogDescription className="sr-only">{c.msgReceived}</DialogDescription>
                        </DialogHeader>
                        <div className="py-6 text-center text-base text-foreground">{c.thanks}</div>
                      </>
                    ) : (
                      <>
                        <DialogHeader>
                          <DialogTitle>{c.writeFounder}</DialogTitle>
                          <DialogDescription>{c.writeFounderSub}</DialogDescription>
                        </DialogHeader>

                        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 pt-2">
                          <div
                            aria-hidden="true"
                            style={{
                              position: "absolute",
                              left: "-10000px",
                              top: "auto",
                              width: 1,
                              height: 1,
                              overflow: "hidden",
                            }}
                          >
                            <label>
                              Website
                              <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                              />
                            </label>
                          </div>

                          <div>
                            <input
                              type="text"
                              required
                              maxLength={100}
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                              placeholder={c.yourName}
                              aria-label={c.yourName}
                              aria-invalid={(touched.name && !!nameError) || undefined}
                              className={`w-full px-4 py-2.5 rounded-md border bg-background text-sm outline-none focus:ring-2 focus:ring-ring ${
                                touched.name && nameError
                                  ? "border-red-500 ring-1 ring-red-400"
                                  : ""
                              }`}
                            />
                            {touched.name && nameError && (
                              <p role="alert" className="mt-1 text-xs text-red-500">
                                {nameError}
                              </p>
                            )}
                          </div>

                          <div>
                            <input
                              type="email"
                              inputMode="email"
                              autoComplete="email"
                              spellCheck={false}
                              required
                              maxLength={254}
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                              placeholder={c.yourEmail}
                              aria-label={c.yourEmail}
                              aria-invalid={(touched.email && !!emailError) || undefined}
                              className={`w-full px-4 py-2.5 rounded-md border bg-background text-sm outline-none focus:ring-2 focus:ring-ring ${
                                touched.email && emailError
                                  ? "border-red-500 ring-1 ring-red-400"
                                  : ""
                              }`}
                            />
                            {touched.email && emailError && (
                              <p role="alert" className="mt-1 text-xs text-red-500">
                                {emailError}
                              </p>
                            )}
                          </div>

                          <div>
                            <textarea
                              required
                              minLength={10}
                              maxLength={2000}
                              rows={5}
                              value={msg}
                              onChange={(e) => setMsg(e.target.value)}
                              onBlur={() => setTouched((t) => ({ ...t, msg: true }))}
                              placeholder={c.yourMessagePh}
                              aria-label={c.yourMessage}
                              aria-invalid={(touched.msg && !!msgError) || undefined}
                              className={`w-full px-4 py-2.5 rounded-md border bg-background text-sm outline-none focus:ring-2 focus:ring-ring resize-none ${
                                touched.msg && msgError ? "border-red-500 ring-1 ring-red-400" : ""
                              }`}
                            />
                            {touched.msg && msgError && (
                              <p role="alert" className="mt-1 text-xs text-red-500">
                                {msgError}
                              </p>
                            )}
                          </div>

                          {status === "error" &&
                            errorMsg &&
                            !nameError &&
                            !emailError &&
                            !msgError && (
                              <p role="alert" className="text-xs text-red-500">
                                {errorMsg}
                              </p>
                            )}

                          <button
                            type="submit"
                            disabled={status === "loading"}
                            className="mt-1 px-5 py-2.5 rounded-md font-semibold text-white text-sm transition-opacity hover:opacity-90 disabled:opacity-70"
                            style={{ backgroundColor: "var(--blue-bright)" }}
                          >
                            {status === "loading" ? c.sending : c.send}
                          </button>
                        </form>
                      </>
                    )}
                  </DialogContent>
                </Dialog>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/exploreindonesia_ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.instagramAria}
                  className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 pt-6 border-t border-white/10 text-xs text-white/70 leading-relaxed">
          {(lang === "id"
            ? `© ${new Date().getFullYear()} ExploreIndonesia.ai · Itinerary perjalanan dan panduan pemesanan di Indonesia · Pengungkapan afiliasi: sebagian tautan di situs ini adalah tautan afiliasi.`
            : (settings?.footerText ?? `© ${new Date().getFullYear()} exploreindonesia.ai`)
          )
            .replace(/\s*We may earn a commission[^.]*\.\s*/gi, " ")
            .replace(/\s+/g, " ")
            .trim()}
        </p>
      </div>
    </footer>
  );
}

export function SiteFooter() {
  return <FooterBar />;
}
