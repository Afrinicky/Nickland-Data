import { UNSUPPORTED_SIM_TYPES } from "@/lib/constants";
import { AlertIcon } from "./ui/icons";

export default function UnsupportedNotice() {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-6">
      <div className="surface rounded-xl2 p-5 border-l-4 border-l-telecel">
        <div className="flex items-center gap-2">
          <AlertIcon className="h-5 w-5 text-telecel" />
          <h3 className="font-display font-bold">What we don&apos;t support</h3>
        </div>
        <p className="text-muted text-sm mt-2">
          These SIM types and situations can&apos;t receive bundles. Please check
          before you pay — payments for these are not refundable.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {UNSUPPORTED_SIM_TYPES.map((t) => (
            <span
              key={t}
              className="rounded-full bg-telecel/10 text-telecel ring-1 ring-telecel/25 px-3 py-1 text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
