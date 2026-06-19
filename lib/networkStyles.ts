// Explicit Tailwind class strings per network accent. We can't build class
// names dynamically (Tailwind's JIT would purge them), so map them out fully.

import type { Network } from "./types";

interface NetworkStyle {
  /** Solid button (network-colored Buy Now). */
  button: string;
  /** Small badge pill. */
  badge: string;
  /** Modal accent strip. */
  strip: string;
  /** Selected pill in the network selector. */
  pillActive: string;
  /** Price text color. */
  price: string;
}

export const NETWORK_STYLES: Record<Network["accent"], NetworkStyle> = {
  mtn: {
    button: "bg-mtn text-black hover:brightness-105",
    badge: "bg-mtn/15 text-mtn ring-1 ring-mtn/30",
    strip: "bg-mtn",
    pillActive: "bg-mtn text-black border-mtn",
    price: "text-mtn",
  },
  telecel: {
    button: "bg-telecel text-white hover:brightness-110",
    badge: "bg-telecel/15 text-telecel ring-1 ring-telecel/30",
    strip: "bg-telecel",
    pillActive: "bg-telecel text-white border-telecel",
    price: "text-telecel",
  },
  airteltigo: {
    button: "bg-airteltigo text-white hover:brightness-110",
    badge: "bg-airteltigo/15 text-airteltigo ring-1 ring-airteltigo/30",
    strip: "bg-airteltigo",
    pillActive: "bg-airteltigo text-white border-airteltigo",
    price: "text-airteltigo",
  },
};
