import type { StoreConfig } from "@/lib/types";

export default function Hero({ store }: { store: StoreConfig }) {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-6 pb-2">
      <div className="surface rounded-xl2 p-6 sm:p-8 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-2xl"
          aria-hidden="true"
        />
        <p className="text-primary text-xs font-semibold uppercase tracking-wider">
          {store.name}
        </p>
        <h1 className="font-display text-display-lg mt-2">Buy Data Bundles</h1>
        <p className="text-muted mt-3 max-w-md leading-relaxed">
          {store.description}
        </p>
      </div>
    </section>
  );
}
