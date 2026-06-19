"use client";

import type { BundlePackage, Network } from "@/lib/types";
import { NETWORK_STYLES } from "@/lib/networkStyles";
import { formatPesewas } from "@/lib/format";

interface Props {
  pkg: BundlePackage;
  network: Network;
  onBuy: (pkg: BundlePackage) => void;
}

export default function BundleCard({ pkg, network, onBuy }: Props) {
  const style = NETWORK_STYLES[network.accent];
  return (
    <div className="surface rounded-xl2 p-4 flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}>
          {network.fullName}
        </span>
      </div>

      <div className="mt-3">
        <p className="font-display text-display-sm leading-none">{pkg.sizeLabel}</p>
        <p className="text-muted text-xs mt-1">One-time payment</p>
      </div>

      {/* Price is the loudest thing on the card. */}
      <p className={`font-display font-extrabold text-2xl mt-3 ${style.price}`}>
        {formatPesewas(pkg.pricePesewas)}
      </p>

      <button
        type="button"
        onClick={() => onBuy(pkg)}
        className={`mt-4 w-full rounded-lg py-2.5 text-sm font-bold transition ${style.button}`}
      >
        Buy Now
      </button>
    </div>
  );
}
