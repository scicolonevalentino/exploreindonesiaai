import { createFileRoute, Link } from "@tanstack/react-router";
import { sanityClient } from "@/lib/sanity";
import { ID_ARTICLES_COUNT_QUERY } from "@/lib/sanity-queries";
import { setCdnCache } from "@/lib/cdn-cache";
import { Logo } from "@/components/Logo";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { hreflangLinks, SITE_URL } from "@/lib/i18n";

const TITLE = "Perencana perjalanan Indonesia dengan AI";
const DESCRIPTION =
  "ExploreIndonesia.ai mengubah rencana perjalananmu menjadi itinerary harian yang bisa langsung dipesan: Bali, Jawa, Komodo, Raja Ampat, dan banyak lagi.";

export const Route = createFileRoute("/id/")({
  loader: async () => {
    let count = 0;
    try {
      count = (await sanityClient.fetch<number>(ID_ARTICLES_COUNT_QUERY)) ?? 0;
    } catch {
      count = 0;
    }
    await setCdnCache();
    return { count };
  },
  head: ({ loaderData }) => {
    const count = loaderData?.count ?? 0;
    const url = `${SITE_URL}/id`;
    return {
      meta: [
        { title: `${TITLE}, ExploreIndonesia.ai` },
        { name: "description", content: DESCRIPTION },
        // Not indexed until there is Indonesian content behind it.
        ...(count === 0 ? [{ name: "robots", content: "noindex, follow" }] : []),
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "id_ID" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }, ...(count > 0 ? hreflangLinks("/", "/id") : [])],
    };
  },
  component: IdHome,
});

function IdHome() {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundColor: "var(--navy-deep, #0b1f3a)",
        backgroundImage:
          "radial-gradient(120% 80% at 20% 0%, rgba(56,189,248,0.22), transparent 60%), radial-gradient(120% 80% at 90% 100%, rgba(45,212,168,0.18), transparent 55%)",
      }}
    >
      <div className="relative z-10 flex items-center justify-between gap-3 px-6 pt-6 sm:px-10 sm:pt-8">
        <Link to="/id" aria-label="Beranda exploreindonesia.ai" className="inline-block">
          <Logo />
        </Link>
        <LanguageSwitch current="id" href="/" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-24 pb-24 sm:pt-32 text-center">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-6 text-white/85">
          Perencana perjalanan Indonesia
        </p>
        <h1 className="font-serif text-white leading-[1.1] text-4xl sm:text-5xl md:text-6xl font-semibold">
          Rencanakan perjalanan ke Indonesia,{" "}
          <span className="italic font-normal">hari demi hari</span>
        </h1>
        <p className="mt-6 text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
          Dari Bali dan Jawa sampai Komodo dan Raja Ampat: itinerary pilihan dengan rute yang
          realistis, penginapan, dan aktivitas yang bisa langsung dipesan.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/id/trips"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold"
            style={{ backgroundColor: "#fff", color: "var(--navy-deep, #0b1f3a)" }}
          >
            Lihat itinerary →
          </Link>
        </div>
      </div>
    </div>
  );
}
