// Shared domain types for the Nickland storefront.
//
// MONEY RULE: every amount in this app is an integer in *pesewas*.
// 1 GHS = 100 pesewas. Never store money as a float. Format for display
// only at the edge with `formatPesewas` (see lib/format.ts).

export type NetworkId = "MTN" | "TELECEL" | "AT_ISHARE" | "AT_BIGTIME";

export interface Network {
  id: NetworkId;
  /** Short label shown on the pill selector. */
  label: string;
  /** Longer label shown on cards / badges. */
  fullName: string;
  /** Tailwind-safe accent token name (matches tailwind.config colors). */
  accent: "mtn" | "telecel" | "airteltigo";
}

export interface BundlePackage {
  id: string;
  network: NetworkId;
  /** Human size label, e.g. "1 GB". */
  sizeLabel: string;
  /** Size in megabytes — what the delivery adapter will consume later. */
  sizeMb: number;
  /** Retail price in integer pesewas. */
  pricePesewas: number;
}

export interface AfaOffer {
  /** Price in integer pesewas. */
  pricePesewas: number;
}

/** Per-tenant store configuration. In Phase 1 this comes from a local map. */
export interface StoreConfig {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  whatsapp: string;
  phone: string;
}
