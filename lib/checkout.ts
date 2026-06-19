// ─────────────────────────────────────────────────────────────────────────────
// CHECKOUT INTEGRATION POINT
//
// This is the SINGLE place Phase 2 wires up Paystack. In Phase 1 it does NOT
// call Paystack — it logs the intended payload and resolves so the UI can show
// a "Redirecting to payment…" toast.
//
// PHASE 2 TODO: replace the body of `initiatePaystackPayment` with:
//   1. POST to backend to create a PENDING order (returns reference)
//   2. Paystack Inline / redirect using NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY
//   3. amount = payload.amountPesewas (Paystack expects the smallest unit)
//   4. handle the callback / verify flow
// Do not change the call sites — they only ever call this one function.
// ─────────────────────────────────────────────────────────────────────────────

import type { NetworkId } from "./types";

export interface CheckoutPayload {
  storeSlug: string;
  network: NetworkId;
  sizeLabel: string;
  sizeMb: number;
  /** Amount in integer pesewas. */
  amountPesewas: number;
  phone: string;
  email: string;
}

export interface AfaCheckoutPayload {
  storeSlug: string;
  amountPesewas: number;
  fullName: string;
  phone: string;
  ghanaCardNumber: string;
  town: string;
  occupation: string;
  dateOfBirth: string;
}

/**
 * Phase 1 stub. Logs the payload and resolves. NO network call happens.
 * @returns the (stubbed) transaction reference the UI can echo back.
 */
export async function initiatePaystackPayment(
  payload: CheckoutPayload | AfaCheckoutPayload
): Promise<{ ok: true; reference: string }> {
  // eslint-disable-next-line no-console
  console.log("[Nickland] initiatePaystackPayment payload (Phase 1 stub):", payload);
  const reference = `NL-STUB-${Date.now()}`;
  return { ok: true, reference };
}
