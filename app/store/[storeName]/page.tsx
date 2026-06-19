import type { Metadata } from "next";
import { getStoreConfig } from "@/lib/storeConfig";
import Storefront from "@/components/Storefront";

interface PageProps {
  params: { storeName: string };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const store = getStoreConfig(decodeURIComponent(params.storeName));
  return {
    title: `${store.name} — Buy Data Bundles`,
    description: store.description,
  };
}

export default function StorePage({ params }: PageProps) {
  const store = getStoreConfig(decodeURIComponent(params.storeName));
  return <Storefront store={store} />;
}
