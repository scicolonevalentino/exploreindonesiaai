// When the Camille pretrip planner script may load.
//
// Experiment lock E-20261126-03 runs on /trips/* until 2026-12-24, so until
// then the original rule stays exactly as it was: load only when the FIRST
// page of the visit is an English trip article (/trips/...), never on
// /id/trips, never because of a later client-side navigation. From
// PRETRIP_PER_ROUTE_FROM (UTC, same date as EN_ARTICLE_TWIN_LINKS_FROM) the
// per-route rule applies: any /trips/* or /id/trips/* page, on every navigation.
export const PRETRIP_PER_ROUTE_FROM = "2026-12-25";

export function pretripPerRoute(now: Date = new Date()): boolean {
  return now.toISOString().slice(0, 10) >= PRETRIP_PER_ROUTE_FROM;
}

export function shouldLoadPretrip(
  pathname: string,
  landingPathname: string,
  now: Date = new Date(),
): boolean {
  if (!pretripPerRoute(now)) return landingPathname.indexOf("/trips/") === 0;
  const p = pathname.startsWith("/id/") ? pathname.slice(3) : pathname;
  return p.startsWith("/trips/");
}
