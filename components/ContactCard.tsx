import type { StoreConfig } from "@/lib/types";
import { WhatsAppIcon, PhoneIcon } from "./ui/icons";

export default function ContactCard({ store }: { store: StoreConfig }) {
  const waNumber = store.whatsapp.replace(/[^\d]/g, "");
  return (
    <section className="mx-auto max-w-3xl px-4 pt-4">
      <div className="surface rounded-xl2 p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <div>
          <p className="font-display font-semibold text-sm">Need help?</p>
          <p className="text-muted text-xs mt-0.5">
            Contact &amp; support — we reply fast.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-black hover:brightness-105 transition"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={`tel:${store.phone.replace(/\s+/g, "")}`}
            className="flex items-center justify-center gap-2 rounded-lg surface px-4 py-2.5 text-sm font-semibold hover:border-primary/40 transition"
          >
            <PhoneIcon className="h-4 w-4 text-primary" />
            Call
          </a>
        </div>
      </div>
    </section>
  );
}
