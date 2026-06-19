import type { StoreConfig } from "@/lib/types";

export default function AboutFooter({ store }: { store: StoreConfig }) {
  return (
    <footer className="mx-auto max-w-3xl px-4 pt-10 pb-12">
      <div className="surface rounded-xl2 p-6">
        <h3 className="font-display font-bold">About {store.name}</h3>
        <p className="text-muted text-sm mt-2 leading-relaxed max-w-lg">
          {store.name} sells affordable MTN, Telecel, and AirtelTigo data
          bundles across Ghana, plus AFA registration. Pay once with mobile
          money or card and get your bundle delivered to your number.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
          <Feature title="Pay once" body="No subscriptions. One payment per bundle." />
          <Feature title="All networks" body="MTN, Telecel & AirtelTigo in one place." />
          <Feature title="Fast support" body="Reach us on WhatsApp anytime." />
        </div>
      </div>

      <p className="text-center text-xs text-muted mt-6">
        © {new Date().getFullYear()} {store.name}. Powered by Nickland.
      </p>
    </footer>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="font-semibold text-primary">{title}</p>
      <p className="text-muted mt-1">{body}</p>
    </div>
  );
}
