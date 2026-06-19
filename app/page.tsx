import Link from "next/link";

// Root landing — the storefront lives at /store/[storeName].
// This page just points demos at the default tenant.
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="surface rounded-xl2 max-w-md w-full p-8 text-center">
        <p className="text-primary font-display font-bold tracking-tight text-sm uppercase">
          Nickland
        </p>
        <h1 className="font-display text-display-sm mt-3">
          Data bundle storefront
        </h1>
        <p className="text-muted mt-3 text-sm">
          Each store has its own public link. Open the demo store to browse
          bundles and try a checkout.
        </p>
        <Link
          href="/store/Nickland"
          className="mt-6 inline-flex items-center justify-center rounded-xl2 bg-primary px-6 py-3 font-semibold text-base text-[#06262b] hover:brightness-110 transition"
        >
          Open Nickland store
        </Link>
      </div>
    </main>
  );
}
