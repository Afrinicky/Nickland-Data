"use client";

import type { Network, NetworkId } from "@/lib/types";
import { NETWORK_STYLES } from "@/lib/networkStyles";

interface Props {
  networks: Network[];
  selected: NetworkId;
  onSelect: (id: NetworkId) => void;
}

export default function NetworkSelector({ networks, selected, onSelect }: Props) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="Choose network"
    >
      {networks.map((n) => {
        const active = n.id === selected;
        const style = NETWORK_STYLES[n.accent];
        return (
          <button
            key={n.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onSelect(n.id)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active
                ? style.pillActive
                : "surface text-muted hover:text-slate-100 hover:border-white/20"
            }`}
          >
            {n.label}
          </button>
        );
      })}
    </div>
  );
}
