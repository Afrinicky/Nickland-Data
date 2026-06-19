// Per-tenant store config. Phase 1: a small in-memory map keyed by slug.
// Phase 3+: replace `getStoreConfig` with a backend lookup (GET /api/stores/:slug).

import type { StoreConfig } from "./types";

const STORES: Record<string, StoreConfig> = {
  nickland: {
    slug: "Nickland",
    name: "Nickland",
    tagline: "Affordable data bundles for all networks",
    description: "Buy MTN, Telecel, and AirtelTigo data in seconds. Pay once, get your bundle.",
    whatsapp: "+233200000000",
    phone: "+233200000000",
  },
};

const DEFAULT_STORE: Omit<StoreConfig, "slug" | "name"> = {
  tagline: "Affordable data bundles for all networks",
  description: "Buy MTN, Telecel, and AirtelTigo data in seconds. Pay once, get your bundle.",
  whatsapp: "+233200000000",
  phone: "+233200000000",
};

/**
 * Look up a store by slug (case-insensitive). Unknown slugs fall back to a
 * generic config using the slug as the display name — so any `/store/X` works
 * for demos until real tenants exist.
 */
export function getStoreConfig(slug: string): StoreConfig {
  const known = STORES[slug.toLowerCase()];
  if (known) return known;
  return { slug, name: slug, ...DEFAULT_STORE };
}
