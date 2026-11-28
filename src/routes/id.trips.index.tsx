import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import type { ArticleListItem } from "@/lib/sanity-queries";
import { setCdnCache } from "@/lib/cdn-cache";
import { hreflangLinks, roundedCount, SITE_URL } from "@/lib/i18n";
import { tripCardImageUrl, tripsHeaderImageUrl } from "@/lib/image-urls";
import { idArticlesQO } from "./index";
import { featuredArticle, parseArr, TripsListing, type Search } from "./trips.index";

function title(count: number) {
  const n = roundedCount(count);
  return n > 0
    ? `Itinerary Liburan di Indonesia: ${n}+ Rute Menurut Durasi, Gaya, dan Pulau`
    : "Itinerary perjalanan Indonesia";
}
const DESCRIPTION =
  "Semua itinerary liburan di Indonesia, bisa difilter menurut destinasi, lama perjalanan, gaya liburan, dan teman perjalanan.";

// Same page as /trips (hero, filters, cards), in Indonesian, listing the
// Indonesian articles.
export const Route = createFileRoute("/id/trips/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    destinations: parseArr(s.destinations),
    tripLengths: parseArr(s.tripLengths),
    styles: parseArr(s.styles),
    travellers: parseArr(s.travellers),
    vibes: parseArr(s.vibes),
  }),
  loader: async ({ context }) => {
    const articles = await context.queryClient.ensureQueryData(idArticlesQO);
    await setCdnCache();
    const header = featuredArticle(articles)?.heroImage;
    const preloads = [
      ...(header?.asset ? [tripsHeaderImageUrl(header)] : []),
      ...articles
        .slice(0, 3)
        .flatMap((a: ArticleListItem) =>
          a.heroImage?.asset ? [tripCardImageUrl(a.heroImage)] : [],
        ),
    ];
    return { count: articles.length, preloads };
  },
  head: ({ loaderData }) => {
    const count = loaderData?.count ?? 0;
    const url = `${SITE_URL}/id/trips`;
    const TITLE = title(count);
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        // An empty listing must not be indexed; it goes live with the first article.
        ...(count === 0 ? [{ name: "robots", content: "noindex, follow" }] : []),
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "id_ID" },
        { property: "og:url", content: url },
      ],
      links: [
        ...(loaderData?.preloads ?? []).map((href) => ({
          rel: "preload",
          as: "image",
          href,
          fetchPriority: "high" as const,
        })),
        { rel: "canonical", href: url },
        ...(count > 0 ? hreflangLinks("/trips", "/id/trips") : []),
      ],
    };
  },
  component: IdTripsPage,
});

function IdTripsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <IdTripsInner />
    </Suspense>
  );
}

function IdTripsInner() {
  const { data: articles } = useSuspenseQuery(idArticlesQO);
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/id/trips" });
  return (
    <TripsListing
      lang="id"
      articles={articles}
      search={search}
      onSearch={(update) => navigate({ search: update, replace: true })}
    />
  );
}
