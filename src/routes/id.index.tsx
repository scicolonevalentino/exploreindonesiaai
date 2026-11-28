import { createFileRoute } from "@tanstack/react-router";
import type { ArticleListItem } from "@/lib/sanity-queries";
import { setCdnCache } from "@/lib/cdn-cache";
import { hreflangLinks, SITE_URL } from "@/lib/i18n";
import { ogHomeImageUrl } from "@/lib/og";
import { HERO_POSTER_URL, HomePage, idArticlesQO, preloadedCardImages } from "./index";

const TITLE = "Perencana perjalanan AI Indonesia";
const DESCRIPTION =
  "ExploreIndonesia.ai mengubah rencana perjalananmu menjadi itinerary harian yang bisa langsung dipesan: Bali, Jawa, Komodo, Raja Ampat, dan banyak lagi.";

// /id is the same homepage as /, in Indonesian: same hero video, sections and
// builder, with the carousel showing the Indonesian articles.
export const Route = createFileRoute("/id/")({
  loader: async ({ context }) => {
    let articles: ArticleListItem[] = [];
    try {
      articles = await context.queryClient.ensureQueryData(idArticlesQO);
    } catch {
      articles = [];
    }
    await setCdnCache();
    return { count: articles.length, preloads: preloadedCardImages(articles) };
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
        { property: "og:image", content: ogHomeImageUrl() },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: ogHomeImageUrl() },
      ],
      links: [
        { rel: "preload", as: "image", href: HERO_POSTER_URL, fetchPriority: "high" as const },
        ...(loaderData?.preloads ?? []).map((href) => ({
          rel: "preload",
          as: "image",
          href,
          fetchPriority: "high" as const,
        })),
        { rel: "canonical", href: url },
        ...(count > 0 ? hreflangLinks("/", "/id") : []),
      ],
    };
  },
  component: IdHome,
});

function IdHome() {
  return <HomePage lang="id" />;
}
