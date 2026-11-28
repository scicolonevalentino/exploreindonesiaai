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
}: {
  current: Lang;
  href: string;
  className?: string;
  /** Smaller pill for the sticky top bar; tap area stays 36x36 px. */
  compact?: boolean;
}) {
  const other: Lang = current === "en" ? "id" : "en";
  const item = compact
    ? "relative inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2"
    : "relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5";
  return (
    <nav
      aria-label={t(current).switchLabel}
      className={`relative z-30 inline-flex items-center gap-0.5 rounded-full border border-white/30 bg-black/20 p-0.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm ${className}`}
    >
      {(["en", "id"] as const).map((l) =>
        l === current ? (
          <span
            key={l}
            aria-current="true"
            aria-label={LANG_NAME[l]}
            className={`${item} bg-white text-[#0b1f3a]`}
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
            className={`${item} text-white/80 hover:text-white`}
          >
            {l}
          </a>
        ),
      )}
    </nav>
  );
}
