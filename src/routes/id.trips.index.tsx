import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense } from "react";
import { sanityClient, urlFor } from "@/lib/sanity";
import { ID_ARTICLES_LIST_QUERY, type ArticleListItem } from "@/lib/sanity-queries";
import { setCdnCache } from "@/lib/cdn-cache";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { hreflangLinks, SITE_URL } from "@/lib/i18n";

const idArticlesQO = queryOptions({
  queryKey: ["sanity", "articles-id"],
  queryFn: () => sanityClient.fetch<ArticleListItem[]>(ID_ARTICLES_LIST_QUERY),
  staleTime: 60_000,
});

const TITLE = "Itinerary perjalanan Indonesia";
const DESCRIPTION =
  "Rute perjalanan pilihan di Indonesia, hari demi hari, dengan penginapan dan aktivitas yang bisa dipesan.";

export const Route = createFileRoute("/id/trips/")({
  loader: async ({ context }) => {
    const articles = await context.queryClient.ensureQueryData(idArticlesQO);
    await setCdnCache();
    return { count: articles.length };
  },
  head: ({ loaderData }) => {
    const count = loaderData?.count ?? 0;
    const url = `${SITE_URL}/id/trips`;
    return {
      meta: [
        { title: `${TITLE}, ExploreIndonesia.ai` },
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
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--cream)" }}>
      <header
        className="relative w-full overflow-hidden px-6 py-8 sm:py-10"
        style={{
          background: "linear-gradient(135deg, var(--navy-deep) 0%, var(--navy-mid) 100%)",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex items-center justify-between gap-3">
            <Link to="/id" className="text-sm text-white/70 hover:text-white">
              ← Beranda
            </Link>
            <LanguageSwitch current="id" href="/trips" />
          </div>
          <h1 className="mt-3 font-serif text-white text-3xl sm:text-4xl font-semibold leading-tight">
            {TITLE}
          </h1>
          <p className="mt-2 text-white/75 text-sm sm:text-base max-w-2xl">
            {articles.length > 0
              ? `${articles.length} rute pilihan untuk menjelajahi Indonesia.`
              : "Rute pilihan untuk menjelajahi Indonesia, dalam bahasa Indonesia."}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        {articles.length === 0 ? (
          <div className="mx-auto max-w-xl text-center py-12">
            <h2
              className="font-serif text-2xl font-semibold mb-3"
              style={{ color: "var(--navy-deep)" }}
            >
              Itinerary berbahasa Indonesia segera hadir
            </h2>
            <p className="mb-6" style={{ color: "var(--navy-mid)" }}>
              Kami sedang menyiapkan rute dalam bahasa Indonesia. Sementara itu, semua itinerary
              tersedia dalam bahasa Inggris.
            </p>
            <a
              href="/trips"
              hrefLang="en"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 font-medium text-white"
              style={{ backgroundColor: "var(--navy-deep)" }}
            >
              Lihat itinerary (bahasa Inggris)
            </a>
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => {
              const slug = item.slug?.current;
              if (!slug) return null;
              const img = item.heroImage?.asset
                ? urlFor(item.heroImage).width(600).height(400).fit("crop").auto("format").url()
                : null;
              return (
                <li key={item._id}>
                  <Link
                    to="/id/trips/$slug"
                    params={{ slug }}
                    className="group block rounded-xl overflow-hidden border h-full bg-white transition-shadow hover:shadow-lg"
                    style={{ borderColor: "var(--border-cream, #e6dfd2)" }}
                  >
                    <div
                      className="aspect-[3/2] w-full overflow-hidden"
                      style={{ backgroundColor: "var(--blue-soft, #e6eef7)" }}
                    >
                      {img && (
                        <img
                          src={img}
                          alt={item.heroImage?.alt ?? item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <h2
                        className="font-serif text-lg font-semibold leading-snug mb-2"
                        style={{ color: "var(--navy-deep)" }}
                      >
                        {item.title}
                      </h2>
                      {item.metaDescription && (
                        <p
                          className="text-sm leading-relaxed line-clamp-3"
                          style={{ color: "var(--text-dark)" }}
                        >
                          {item.metaDescription}
                        </p>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
