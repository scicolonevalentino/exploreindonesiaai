// Whether any live Indonesian article exists, for the English hubs (/ and
// /trips) that link to their /id counterparts only once there is content.
//
// The count is carried in the route's loader data, and ONLY when it is > 0:
// with no Indonesian content the loader returns exactly what it returned
// before (the bare list), so the server HTML and its dehydrated payload stay
// byte-identical.
import { sanityClient } from "@/lib/sanity";
import { ID_ARTICLES_COUNT_QUERY } from "@/lib/sanity-queries";

export type WithIdCount<T> = T | { data: T; idCount: number };

/** Live Indonesian article count; 0 on any error. */
export async function fetchIdArticleCount(): Promise<number> {
  try {
    return (await sanityClient.fetch<number>(ID_ARTICLES_COUNT_QUERY)) ?? 0;
  } catch {
    return 0;
  }
}

/** Wrap loader data with the count only when there is Indonesian content. */
export function withIdCount<T>(data: T, idCount: number): WithIdCount<T> {
  return idCount > 0 ? { data, idCount } : data;
}

/** Inverse of withIdCount. */
export function readIdCount<T>(v: WithIdCount<T> | undefined): {
  data: T | undefined;
  idCount: number;
} {
  if (v && typeof v === "object" && !Array.isArray(v) && "idCount" in v && "data" in v) {
    return { data: v.data, idCount: v.idCount };
  }
  return { data: v as T | undefined, idCount: 0 };
}
