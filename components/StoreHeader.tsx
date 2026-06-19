"use client";

import type { StoreConfig } from "@/lib/types";
import ThemeToggle from "./ThemeToggle";
import { ShieldCheckIcon, SearchIcon, ShareIcon } from "./ui/icons";

interface Props {
  store: StoreConfig;
  onVerifyPayment: () => void;
  onTrackOrders: () => void;
  onShare: () => void;
}

export default function StoreHeader({
  store,
  onVerifyPayment,
  onTrackOrders,
  onShare,
}: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-base/80 backdrop-blur-md">
      <div className="mx-auto max-w-3xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-[#06262b] font-display font-extrabold text-sm">
                {store.name.charAt(0).toUpperCase()}
              </span>
              <span className="font-display font-bold truncate">{store.name}</span>
            </div>
            <p className="text-muted text-xs mt-0.5 truncate">{store.tagline}</p>
          </div>
          <ThemeToggle />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <HeaderButton onClick={onVerifyPayment} icon={<ShieldCheckIcon className="h-4 w-4" />}>
            Verify Payment
          </HeaderButton>
          <HeaderButton onClick={onTrackOrders} icon={<SearchIcon className="h-4 w-4" />}>
            Track Orders
          </HeaderButton>
          <HeaderButton onClick={onShare} icon={<ShareIcon className="h-4 w-4" />}>
            Share Store
          </HeaderButton>
        </div>
      </div>
    </header>
  );
}

function HeaderButton({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium hover:border-primary/40 transition"
    >
      <span className="text-primary">{icon}</span>
      <span className="truncate">{children}</span>
    </button>
  );
}
