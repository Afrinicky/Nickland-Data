# Nickland — Data Bundle Platform

Multi-tenant data bundle reseller for the Ghanaian market (MTN, Telecel,
AirtelTigo + AFA registration). Built phase by phase.

> **Status: Phase 1 complete — Customer Storefront.**
> Payments, backend, agent dashboard and admin panel come in later phases.

---

## Phase 1 — Customer Storefront (this build)

Public, no-login storefront at `/store/[storeName]`. The store name in the URL
is the tenant identifier (e.g. `/store/Nickland`).

### Tech
- Next.js (App Router) + React + TypeScript
- Tailwind CSS — dark base with network-coded accents (MTN amber, Telecel red,
  AirtelTigo blue) and a cyan primary action color
- Fonts: Sora (display) + Inter (body)
- **All money is stored as integer pesewas** and only formatted to GHS at the
  edge (`lib/format.ts`).

### Run it locally
```bash
npm install
npm run dev
```
Then open: **http://localhost:3000/store/Nickland**

(`http://localhost:3000` is a small landing page that links into the store.)

Production build check:
```bash
npm run build
```

### What's included
- Sticky store header: name + tagline, light/dark toggle, and **Verify
  Payment**, **Track Orders**, **Share Store** buttons.
- Hero + Contact & Support card (WhatsApp / Call from store config).
- Tabs: **Data Bundles** and **AFA Registration**.
- Network selector pills: MTN, Telecel, AirtelTigo iShare, AirtelTigo BigTime.
- Bundle grid (2-up on mobile) with network badge, size, loud price,
  "One-time payment", and a network-colored **Buy Now** button.
  Skeleton loaders ("Loading packages…") prevent layout shift while fetching.
- Buy modal (Network, Data Size, Price, Phone, Email, Cancel / Purchase).
- AFA tab + registration form (Full Name, Phone, Ghana Card Number, Town,
  Occupation, Date of Birth).
- Verify Payment modal (reference + recovery steps).
- Track Orders modal (phone / order code lookup).
- "What we don't support" notice (Turbonet, Merchant, EVD, Broadband,
  Blacklisted, Roaming, Different Network, Wrong Number, Inactive Number).
- About + footer.
- Accessibility: responsive to 360px, visible focus rings, `prefers-reduced-motion`
  respected, skeletons over spinners, no layout shift.

### Mock data
`lib/mockPackages.ts` holds the MTN price table from the brief plus sample
Telecel and AirtelTigo packages, and the AFA price (GHS 15.00). `fetchPackages`
/ `fetchAfaOffer` return Promises so they're a drop-in swap for a real API in
Phase 3.

### What's stubbed (and where the hook is)
- **Checkout does NOT call Paystack yet.** Clicking **Purchase** logs the
  intended payload to the console and shows a *"Redirecting to payment…
  (Paystack integration pending)"* toast.
- The single integration point is `initiatePaystackPayment(payload)` in
  **`lib/checkout.ts`** — Phase 2 replaces its body; call sites don't change.
- **Verify Payment** and **Track Orders** show placeholder flows; they wire up
  in Phase 2 / Phase 3 respectively.

### Configuration
Copy `.env.example` to `.env.local`. Phase 1 needs no real keys; the file
documents the Paystack and backend variables used in later phases.
