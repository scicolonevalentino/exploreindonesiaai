import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, useQuery, queryOptions } from "@tanstack/react-query";
import { Suspense } from "react";
import { sanityClient, urlFor } from "@/lib/sanity";
import { articleHeroImageUrl } from "@/lib/image-urls";
import { TripArticleView } from "@/components/trip/TripArticleView";
import {
  ARTICLE_BY_SLUG_QUERY,
  RELATED_ARTICLES_QUERY,
  GUIDES_BY_DESTINATION_QUERY,
  type Article,
  type ArticleListItem,
  type GuideListItem,
} from "@/lib/sanity-queries";
import { setCdnCache } from "@/lib/cdn-cache";
import { enArticleTwinLinksActive, hreflangLinks, tripPath } from "@/lib/i18n";

const articleQO = (slug: string) =>
  queryOptions({
    queryKey: ["sanity", "article", slug],
    queryFn: async () => {
      const a = await sanityClient.fetch<Article | null>(ARTICLE_BY_SLUG_QUERY, { slug });
      if (!a) throw notFound();
      // The Indonesian twin (switcher + hreflang) only appears on English
      // article pages from EN_ARTICLE_TWIN_LINKS_FROM on; before that the
      // field is nulled (what the query returns with no twin) so the page
      // renders exactly as without a twin.
      if (a.idTwinSlug && !enArticleTwinLinksActive()) return { ...a, idTwinSlug: null };
      return a;
    },
    staleTime: 60_000,
  });

const relatedQO = (
  slug: string,
  destinationPrimary?: string,
  travelStylePrimary?: string,
  tripLengthBucket?: string,
) =>
  queryOptions({
    queryKey: ["sanity", "related", slug, destinationPrimary, travelStylePrimary, tripLengthBucket],
    queryFn: () =>
      sanityClient.fetch<ArticleListItem[]>(RELATED_ARTICLES_QUERY, {
        slug,
        destinationPrimary: destinationPrimary ?? "",
        travelStylePrimary: travelStylePrimary ?? "",
        tripLengthBucket: tripLengthBucket ?? "",
      }),
    staleTime: 5 * 60_000,
  });

// Supporting guides for this trip's destination cluster (best-time, where-to-stay,
// etc.). Surfaced as cross-links so an itinerary reader can go deeper on the
// destination. Resolved in the loader so the links render in the server HTML.
const guidesForDestQO = (destinationPrimary?: string) =>
  queryOptions({
    queryKey: ["sanity", "guidesForDest", destinationPrimary],
    queryFn: () =>
      destinationPrimary
        ? sanityClient.fetch<GuideListItem[]>(GUIDES_BY_DESTINATION_QUERY, {
            destination: destinationPrimary,
          })
        : Promise.resolve([]),
    staleTime: 5 * 60_000,
  });

export const Route = createFileRoute("/trips/$slug")({
  loader: async ({ context, params }) => {
    const a = await context.queryClient.ensureQueryData(articleQO(params.slug));
    // Resolve related articles in the loader so the internal links render in the
    // server HTML (crawlers and AI engines that don't execute JS can see them).
    await Promise.all([
      context.queryClient.ensureQueryData(
        relatedQO(params.slug, a.destinationPrimary, a.travelStylePrimary, a.tripLengthBucket),
      ),
      context.queryClient.ensureQueryData(guidesForDestQO(a.destinationPrimary)),
    ]);
    await setCdnCache();
    return a;
  },
  head: ({ loaderData, params }) => {
    const a = loaderData as Article | undefined;
    if (!a) return {};
    const img = a.heroImage?.asset
      ? urlFor(a.heroImage).width(1200).height(630).fit("crop").auto("format").url()
      : undefined;
    const url = `https://exploreindonesia.ai/trips/${params.slug}`;
    const title = a.metaTitle || a.title;
    const description = a.metaDescription;
    return {
      meta: [
        { title: a.metaTitle || `${a.title}, ExploreIndonesia.ai` },
        ...(description ? [{ name: "description", content: description }] : []),
        { property: "og:title", content: title },
        ...(description ? [{ property: "og:description", content: description }] : []),
        { property: "og:type", content: "article" },
        { property: "og:site_name", content: "ExploreIndonesia.ai" },
        { property: "og:url", content: url },
        ...(img ? [{ property: "og:image", content: img }] : []),
        ...(img ? [{ property: "og:image:width", content: "1200" }] : []),
        ...(img ? [{ property: "og:image:height", content: "630" }] : []),
        ...(img && a.heroImage?.alt
          ? [{ property: "og:image:alt", content: a.heroImage.alt }]
          : []),
        { name: "twitter:card", content: img ? "summary_large_image" : "summary" },
        { name: "twitter:title", content: title },
        ...(description ? [{ name: "twitter:description", content: description }] : []),
        ...(img ? [{ name: "twitter:image", content: img }] : []),
      ],
      links: [
        // The hero is the LCP element. Preloading it from <head> starts the
        // fetch with the first bytes of HTML rather than after layout.
        ...(a.heroImage?.asset
          ? [
              {
                rel: "preload",
                as: "image",
                href: articleHeroImageUrl(a.heroImage),
                fetchPriority: "high" as const,
              },
            ]
          : []),
        { rel: "canonical", href: url },
        // hreflang only when a live Indonesian twin exists.
        ...(a.idTwinSlug
          ? hreflangLinks(tripPath("en", params.slug), tripPath("id", a.idTwinSlug))
          : []),
      ],
    };
  },

  component: ArticlePage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div>
        <h1 className="font-serif text-2xl mb-2">Couldn't load this trip</h1>
        <p className="text-sm text-muted-foreground">
          {error instanceof Error ? error.message : String(error)}
        </p>
        <Link to="/trips" className="mt-4 inline-block underline">
          Back to all trips
        </Link>
      </div>
    </div>
  ),
  notFoundComponent: NotFoundComponent,
});

function NotFoundComponent() {
  const { slug } = Route.useParams();
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--cream, #f8f5ef)" }}
    >
      <div className="max-w-lg w-full text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.25em] mb-4"
          style={{ color: "var(--teal-link, #0f766e)" }}
        >
          404, Trip not found
        </p>
        <h1
          className="font-serif text-3xl sm:text-4xl font-semibold mb-4"
          style={{ color: "var(--navy-deep, #0b1f3a)" }}
        >
          We couldn't find that itinerary
        </h1>
        <p className="text-base mb-2" style={{ color: "var(--navy-mid, #1e3a5f)" }}>
          The trip{" "}
          <code
            className="px-1.5 py-0.5 rounded text-sm"
            style={{
              backgroundColor: "var(--blue-soft, #e6eef7)",
              color: "var(--navy-deep, #0b1f3a)",
            }}
          >
            /{slug}
          </code>{" "}
          doesn't exist or may have been moved.
        </p>
        <p className="text-sm mb-8" style={{ color: "var(--slate-muted, #64748b)" }}>
          Browse our full collection of hand-picked Indonesia itineraries instead.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/trips"
            className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--navy-deep, #0b1f3a)",
              color: "#fff",
            }}
          >
            Browse all trips
          </Link>
          <Link
            to="/"
            className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors hover:bg-black/5"
            style={{
              borderColor: "var(--border-cream, #e6dfd2)",
              color: "var(--navy-deep, #0b1f3a)",
            }}
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ArticlePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ArticleInner />
    </Suspense>
  );
}

function ArticleInner() {
  const { slug } = Route.useParams();
  const { data: a } = useSuspenseQuery(articleQO(slug));
  const { data: related = [] } = useQuery(
    relatedQO(slug, a.destinationPrimary, a.travelStylePrimary, a.tripLengthBucket),
  );
  const { data: destGuides = [] } = useQuery(guidesForDestQO(a.destinationPrimary));
  return (
    <TripArticleView
      article={a}
      slug={slug}
      lang="en"
      related={related}
      destGuides={destGuides}
      switchHref={a.idTwinSlug ? tripPath("id", a.idTwinSlug) : undefined}
    />
  );
}
