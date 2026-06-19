// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — Phase 1 only.
//
// This file is the SINGLE source of bundle/AFA data for the storefront today.
// It is intentionally shaped to be trivially swappable for an API call later:
// `fetchPackages` returns a Promise just like a real fetch would. In Phase 3,
// replace the body of `fetchPackages` / `fetchAfaOffer` with a call to the
// backend (GET /api/packages) and delete the static arrays below.
// ─────────────────────────────────────────────────────────────────────────────

import type { AfaOffer, BundlePackage, Network, NetworkId } from "./types";
import { toPesewas } from "./format";

export const NETWORKS: Network[] = [
  { id: "MTN", label: "MTN", fullName: "MTN", accent: "mtn" },
  { id: "TELECEL", label: "Telecel", fullName: "Telecel", accent: "telecel" },
  { id: "AT_ISHARE", label: "AirtelTigo iShare", fullName: "AirtelTigo iShare", accent: "airteltigo" },
  { id: "AT_BIGTIME", label: "AirtelTigo BigTime", fullName: "AirtelTigo BigTime", accent: "airteltigo" },
];

// MTN pricing table (from the brief). Prices are GHS; stored as pesewas.
const MTN_TABLE: Array<[size: string, mb: number, ghs: number]> = [
  ["1 GB", 1000, 5.5],
  ["2 GB", 2000, 11.0],
  ["3 GB", 3000, 16.0],
  ["4 GB", 4000, 20.0],
  ["5 GB", 5000, 25.0],
  ["6 GB", 6000, 30.0],
  ["8 GB", 8000, 38.0],
  ["10 GB", 10000, 46.0],
  ["15 GB", 15000, 66.0],
  ["20 GB", 20000, 90.0],
  ["25 GB", 25000, 115.0],
  ["30 GB", 30000, 135.0],
  ["40 GB", 40000, 168.0],
  ["50 GB", 50000, 207.0],
];

// Sample Telecel pricing.
const TELECEL_TABLE: Array<[string, number, number]> = [
  ["1 GB", 1000, 5.0],
  ["2 GB", 2000, 10.0],
  ["3 GB", 3000, 14.5],
  ["5 GB", 5000, 23.0],
  ["10 GB", 10000, 44.0],
  ["20 GB", 20000, 85.0],
];

// Sample AirtelTigo iShare pricing.
const AT_ISHARE_TABLE: Array<[string, number, number]> = [
  ["1 GB", 1000, 4.8],
  ["2 GB", 2000, 9.5],
  ["3 GB", 3000, 13.5],
  ["5 GB", 5000, 22.0],
  ["10 GB", 10000, 42.0],
];

// Sample AirtelTigo BigTime pricing (larger time-based allowances).
const AT_BIGTIME_TABLE: Array<[string, number, number]> = [
  ["25 GB", 25000, 60.0],
  ["50 GB", 50000, 90.0],
  ["100 GB", 100000, 150.0],
];

function build(network: NetworkId, table: Array<[string, number, number]>): BundlePackage[] {
  return table.map(([sizeLabel, sizeMb, ghs], i) => ({
    id: `${network}-${i}`,
    network,
    sizeLabel,
    sizeMb,
    pricePesewas: toPesewas(ghs),
  }));
}

export const MOCK_PACKAGES: BundlePackage[] = [
  ...build("MTN", MTN_TABLE),
  ...build("TELECEL", TELECEL_TABLE),
  ...build("AT_ISHARE", AT_ISHARE_TABLE),
  ...build("AT_BIGTIME", AT_BIGTIME_TABLE),
];

export const MOCK_AFA_OFFER: AfaOffer = {
  pricePesewas: toPesewas(15.0), // AFA registration: GHS 15.00
};

// Simulated async fetch so we can show skeletons and swap to a real API later.
function delay<T>(value: T, ms = 650): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/**
 * Phase 1: returns mock packages after a short delay.
 * Phase 3: replace body with `fetch(`${API}/api/packages?store=${slug}`)`.
 */
export async function fetchPackages(_storeSlug: string): Promise<BundlePackage[]> {
  return delay(MOCK_PACKAGES);
}

/**
 * Phase 1: returns the mock AFA offer.
 * Phase 3: replace with a real API call keyed by store slug.
 */
export async function fetchAfaOffer(_storeSlug: string): Promise<AfaOffer> {
  return delay(MOCK_AFA_OFFER);
}
