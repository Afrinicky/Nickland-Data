// Money formatting helpers. All amounts are integer pesewas internally.

/**
 * Format integer pesewas as a GHS string with 2 decimals.
 * e.g. 550 -> "GHS 5.50", 11000 -> "GHS 110.00"
 */
export function formatPesewas(pesewas: number): string {
  const cedis = pesewas / 100;
  return `GHS ${cedis.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Convenience: GHS amount (as a number) -> integer pesewas. */
export function toPesewas(cedis: number): number {
  return Math.round(cedis * 100);
}
