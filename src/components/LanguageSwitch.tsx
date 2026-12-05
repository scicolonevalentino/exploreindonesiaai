import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";

const LANG_NAME: Record<Lang, string> = { en: "English", id: "Bahasa Indonesia" };

// EN / ID toggle. The current language is shown as plain text; the other one
// links to `href` (the twin page when one exists, otherwise that language's
// home/listing). A plain <a> on purpose: the target is computed per page and
// may not be a typed route. Each item is at least 44x44 px so it is an easy
// tap target on phones.
export function LanguageSwitch({
  current,
  href,
  className = "",
  compact = false,
  tone = "dark",
}: {
  current: Lang;
  href: string;
  className?: string;
  /** Smaller pill for the sticky top bar; tap area stays 40x40 px. */
  compact?: boolean;
  /** "dark" = white text over a photo or the teal bar; "light" = on a light page. */
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  const other: Lang = current === "en" ? "id" : "en";
  const item = compact
    ? "relative inline-flex min-h-10 min-w-10 items-center justify-center rounded-full px-2.5"
    : "relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5";
  return (
    <nav
      aria-label={t(current).switchLabel}
      className={`relative z-30 inline-flex items-center gap-0.5 rounded-full border p-0.5 text-xs font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${
        light
          ? "border-[#0b1f3a]/15 bg-white text-[#0b1f3a] shadow-sm"
          : "border-white/40 bg-black/25 text-white"
      } ${className}`}
    >
      {(["en", "id"] as const).map((l) =>
        l === current ? (
          <span
            key={l}
            aria-current="true"
            aria-label={LANG_NAME[l]}
            className={`${item} ${light ? "bg-[#0b1f3a] text-white" : "bg-white text-[#0b1f3a]"}`}
          >
            {l}
          </span>
        ) : (
          <a
            key={l}
            href={href}
            hrefLang={other}
            lang={other}
            aria-label={LANG_NAME[l]}
            data-lang-switch={l}
            className={`${item} touch-manipulation ${
              light ? "text-[#0b1f3a]/70 hover:text-[#0b1f3a]" : "text-white hover:bg-white/15"
            }`}
          >
            {l}
          </a>
        ),
      )}
    </nav>
  );
}
