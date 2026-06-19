"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  AfaOffer,
  BundlePackage,
  NetworkId,
  StoreConfig,
} from "@/lib/types";
import { NETWORKS, fetchPackages, fetchAfaOffer } from "@/lib/mockPackages";
import { ToastProvider, useToast } from "./ui/Toast";
import StoreHeader from "./StoreHeader";
import Hero from "./Hero";
import ContactCard from "./ContactCard";
import NetworkSelector from "./NetworkSelector";
import BundleGrid from "./BundleGrid";
import AfaTab from "./AfaTab";
import UnsupportedNotice from "./UnsupportedNotice";
import AboutFooter from "./AboutFooter";
import BuyModal from "./BuyModal";
import AfaModal from "./AfaModal";
import VerifyPaymentModal from "./VerifyPaymentModal";
import TrackOrdersModal from "./TrackOrdersModal";

type Tab = "data" | "afa";

export default function Storefront({ store }: { store: StoreConfig }) {
  return (
    <ToastProvider>
      <StorefrontInner store={store} />
    </ToastProvider>
  );
}

function StorefrontInner({ store }: { store: StoreConfig }) {
  const toast = useToast();

  // Data state
  const [packages, setPackages] = useState<BundlePackage[]>([]);
  const [afaOffer, setAfaOffer] = useState<AfaOffer | null>(null);
  const [loading, setLoading] = useState(true);

  // UI state
  const [tab, setTab] = useState<Tab>("data");
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkId>("MTN");

  // Modal state
  const [buyPkg, setBuyPkg] = useState<BundlePackage | null>(null);
  const [afaOpen, setAfaOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);

  // Phase 1: fetch from mock data (swappable for API in Phase 3).
  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchPackages(store.slug), fetchAfaOffer(store.slug)]).then(
      ([pkgs, offer]) => {
        if (!active) return;
        setPackages(pkgs);
        setAfaOffer(offer);
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, [store.slug]);

  const network = useMemo(
    () => NETWORKS.find((n) => n.id === selectedNetwork)!,
    [selectedNetwork]
  );

  const visiblePackages = useMemo(
    () => packages.filter((p) => p.network === selectedNetwork),
    [packages, selectedNetwork]
  );

  const onShare = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/store/${store.slug}`;
    const shareData = {
      title: `${store.name} — Buy Data Bundles`,
      text: store.tagline,
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.show("Store link copied to clipboard.", "success");
    } catch {
      // user cancelled share, or clipboard blocked — no-op
    }
  };

  return (
    <div className="min-h-screen">
      <StoreHeader
        store={store}
        onVerifyPayment={() => setVerifyOpen(true)}
        onTrackOrders={() => setTrackOpen(true)}
        onShare={onShare}
      />

      <Hero store={store} />
      <ContactCard store={store} />

      <main className="mx-auto max-w-3xl px-4 pt-6">
        {/* Tabs */}
        <div
          className="surface inline-flex rounded-full p-1 gap-1"
          role="tablist"
          aria-label="Store sections"
        >
          <TabButton active={tab === "data"} onClick={() => setTab("data")}>
            Data Bundles
          </TabButton>
          <TabButton active={tab === "afa"} onClick={() => setTab("afa")}>
            AFA Registration
          </TabButton>
        </div>

        <div className="mt-4">
          {tab === "data" ? (
            <>
              <NetworkSelector
                networks={NETWORKS}
                selected={selectedNetwork}
                onSelect={setSelectedNetwork}
              />
              <div className="mt-4">
                <BundleGrid
                  loading={loading}
                  packages={visiblePackages}
                  network={network}
                  onBuy={(pkg) => setBuyPkg(pkg)}
                />
              </div>
            </>
          ) : (
            <AfaTab
              loading={loading}
              offer={afaOffer}
              onRegister={() => setAfaOpen(true)}
            />
          )}
        </div>
      </main>

      <UnsupportedNotice />
      <AboutFooter store={store} />

      {/* Modals */}
      <BuyModal
        open={buyPkg !== null}
        onClose={() => setBuyPkg(null)}
        pkg={buyPkg}
        network={buyPkg ? network : null}
        store={store}
      />
      <AfaModal
        open={afaOpen}
        onClose={() => setAfaOpen(false)}
        offer={afaOffer}
        store={store}
      />
      <VerifyPaymentModal open={verifyOpen} onClose={() => setVerifyOpen(false)} />
      <TrackOrdersModal open={trackOpen} onClose={() => setTrackOpen(false)} />
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-primary text-[#06262b]"
          : "text-muted hover:text-slate-100"
      }`}
    >
      {children}
    </button>
  );
}
