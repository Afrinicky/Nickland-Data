"use client";

import type { AfaOffer } from "@/lib/types";
import { formatPesewas } from "@/lib/format";

interface Props {
  loading: boolean;
  offer: AfaOffer | null;
  onRegister: () => void;
}

export default function AfaTab({ loading, offer, onRegister }: Props) {
  if (loading || !offer) {
    return (
      <div className="surface rounded-xl2 p-5">
        <div className="skeleton h-5 w-32" />
        <div className="skeleton h-8 w-24 mt-3" />
        <div className="skeleton h-10 w-full mt-5" />
      </div>
    );
  }

  return (
    <div className="surface rounded-xl2 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-lg">AFA Registration</h3>
          <p className="text-muted text-sm mt-1 max-w-sm">
            Register a new SIM for the AFA service. Submit your details and we
            handle the rest.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-muted text-xs">One-time fee</p>
          <p className="font-display font-extrabold text-2xl text-primary">
            {formatPesewas(offer.pricePesewas)}
          </p>
        </div>
        <button
          type="button"
          onClick={onRegister}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-[#06262b] hover:brightness-110 transition"
        >
          Register Now
        </button>
      </div>
    </div>
  );
}
