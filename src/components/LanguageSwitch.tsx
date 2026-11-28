import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";

// EN / ID toggle for the dark page headers. The current language is shown as
// plain text; the other one links to `href` (the twin page when one exists,
// otherwise that language's home/listing). A plain <a> on purpose: the target
// is computed per page and may not be a typed route.
export function LanguageSwitch({
  current,
  href,
  className = "",
}: {
  current: Lang;
  href: string;
  className?: string;
}) {
  const other: Lang = current === "en" ? "id" : "en";
  const item = "px-2 py-0.5 rounded-full";
  return (
    <nav
      aria-label={t(current).switchLabel}
      className={`inline-flex items-center gap-0.5 rounded-full border border-white/30 bg-black/20 p-0.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm ${className}`}
    >
      {(["en", "id"] as const).map((l) =>
        l === current ? (
          <span key={l} aria-current="true" className={`${item} bg-white text-[#0b1f3a]`}>
            {l}
          </span>
        ) : (
          <a
            key={l}
            href={href}
            hrefLang={other}
            lang={other}
            className={`${item} text-white/80 hover:text-white`}
          >
            {l}
          </a>
        ),
      )}
    </nav>
  );
}
