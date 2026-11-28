// Shared trip-builder types — safe for both client and server bundles.
// Keep this file free of secrets and server-only imports.

import { z } from "zod";

export const CATEGORIES = [
  "activity",
  "spa_wellness",
  "private_transfer",
  "on_demand_transport",
  "accommodation",
  "ferry_transport",
  "esim",
  "tip",
] as const;

export const PARTNERS = [
  "viator",
  "getyourguide",
  "klook",
  "booking",
  "12go",
  "airalo",
  "welcomepickups",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Partner = (typeof PARTNERS)[number];

export const ItineraryItemSchema = z.object({
  day: z.number().int().min(1),
  time: z.string().optional(),
  type: z.enum(["bookable", "informational"]),
  category: z.enum(CATEGORIES),
  title: z.string(),
  description: z.string(),
  location: z.string(),
  searchQuery: z.string(),
  partner: z.enum(PARTNERS).optional(),
  productId: z.string().optional(),
  price: z.number().optional(),
  currency: z.string().optional(),
  deepLink: z.string().optional(),
  // Product photo (currently from Viator's API); absent for partners without
  // images — the UI then shows a branded category fallback.
  imageUrl: z.string().optional(),
  matchStatus: z.enum(["pending", "matched", "no_match"]),
  noMatchReason: z.string().optional(),
  // Optional bookable add-on ("there's a lovely spa nearby") — rendered as a
  // gold "Recommended" card. Still goes through affiliate matching like any
  // bookable item.
  suggested: z.boolean().optional(),
});

export type ItineraryItem = z.infer<typeof ItineraryItemSchema>;

export const TripSchema = z.object({
  title: z.string(),
  summary: z.string(),
  days: z.number().int().min(1),
  items: z.array(ItineraryItemSchema),
});

export type Trip = z.infer<typeof TripSchema>;

export const TripPreferencesSchema = z.object({
  // P1 UX is prompt-first: the user pastes a freeform trip idea or itinerary
  // and we build from that. The granular fields below are optional and unused
  // by the P1 page — kept for the future granular-input CTA.
  prompt: z.string().max(20000).optional(),
  destinations: z.array(z.string()).optional(),
  days: z.number().int().min(1).max(30).optional(),
  month: z.string().optional(),
  budget: z.enum(["budget", "mid", "luxury"]).optional(),
  travelers: z.number().int().min(1).max(12).optional(),
  interests: z.array(z.string()).optional(),
  pace: z.enum(["relaxed", "balanced", "packed"]).optional(),
  notes: z.string().max(4000).optional(),
  existingItinerary: z.string().max(20000).optional(),
  // UI language of the builder that sent the request. "id" makes the model
  // write user-facing text in Bahasa Indonesia; absent means English.
  lang: z.enum(["en", "id"]).optional(),
});

export type TripPreferences = z.infer<typeof TripPreferencesSchema>;

// "Local Insights" tip produced by the second Claude call (insights.server.ts).
// Client-safe type — the zod validation lives server-side.
export type InsightLabel = "ai_blind_spot" | "local_knowledge" | "easy_to_miss";

export type Insight = {
  // Day of the itinerary the tip is woven into (rendered inside that day block).
  day: number;
  destination: string;
  tip: string;
  label: InsightLabel;
};

// Categories that may never carry a booking link, regardless of what the
// model emits. Enforced in code after generation (defense in depth).
export const ALWAYS_INFORMATIONAL: ReadonlySet<Category> = new Set(["on_demand_transport", "tip"]);

// How many "Recommended" add-ons (suggested:true) a trip may show, scaled to
// length and hard-capped at 3. LLMs approximate counts, so the prompt asks for
// these but this is enforced in code after generation (defense in depth): 1 for
// trips up to 5 days, 2 for 6-10, 3 for 11+. Floor of 1 guards a missing length.
export function recommendedCap(days: number): number {
  return Math.min(3, Math.max(1, Math.ceil(days / 5)));
}

// Partner routing per category: try in order, stop at first match.
export const PARTNER_ROUTING: Record<Category, Partner[]> = {
  // Viator first (real product + live price). GetYourGuide is a targeted search
  // deep-link (no price); Klook is the last-resort smart link.
  activity: ["viator", "getyourguide", "klook"],
  spa_wellness: ["viator", "getyourguide", "klook"],
  // Airport transfers: Viator gives a real product + price; Welcome Pickups
  // (Travelpayouts smart link, airport-gated) is the fallback.
  private_transfer: ["viator", "welcomepickups"],
  on_demand_transport: [],
  accommodation: ["booking"],
  ferry_transport: ["12go"],
  esim: ["airalo"],
  tip: [],
};
