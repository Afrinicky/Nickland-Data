"use client";

import type { BundlePackage, Network } from "@/lib/types";
import BundleCard from "./BundleCard";

interface Props {
  loading: boolean;
  packages: BundlePackage[];
  network: Network;
  onBuy: (pkg: BundlePackage) => void;
}

export default function BundleGrid({ loading, packages, network, onBuy }: Props) {
  if (loading) {
    return (
      <div>
        <p className="text-muted text-sm mb-3" aria-live="polite">
          Loading packages…
        </p>
        {/* Skeletons prevent layout shift while packages load. */}
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <BundleSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (packages.length === 0) {
    return (
      <div className="surface rounded-xl2 p-8 text-center text-muted text-sm">
        No packages available for {network.fullName} yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {packages.map((pkg) => (
        <BundleCard key={pkg.id} pkg={pkg} network={network} onBuy={onBuy} />
      ))}
    </div>
  );
}

function BundleSkeleton() {
  return (
    <div className="surface rounded-xl2 p-4">
      <div className="skeleton h-5 w-20" />
      <div className="skeleton h-8 w-24 mt-3" />
      <div className="skeleton h-3 w-16 mt-2" />
      <div className="skeleton h-7 w-28 mt-3" />
      <div className="skeleton h-9 w-full mt-4" />
    </div>
  );
}
