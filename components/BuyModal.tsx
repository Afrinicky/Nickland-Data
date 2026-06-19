"use client";

import { useState } from "react";
import type { BundlePackage, Network, StoreConfig } from "@/lib/types";
import { NETWORK_STYLES } from "@/lib/networkStyles";
import { formatPesewas } from "@/lib/format";
import { initiatePaystackPayment } from "@/lib/checkout";
import { useToast } from "./ui/Toast";
import Modal from "./ui/Modal";
import Field from "./ui/Field";

interface Props {
  open: boolean;
  onClose: () => void;
  pkg: BundlePackage | null;
  network: Network | null;
  store: StoreConfig;
}

const GH_PHONE = /^0\d{9}$/;

export default function BuyModal({ open, onClose, pkg, network, store }: Props) {
  const toast = useToast();
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!pkg || !network) return null;
  const style = NETWORK_STYLES[network.accent];

  const reset = () => {
    setPhone("");
    setEmail("");
    setSubmitting(false);
  };

  const close = () => {
    reset();
    onClose();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!GH_PHONE.test(phone.trim())) {
      toast.show("Enter a valid 10-digit Ghana number (e.g. 0541234567).", "error");
      return;
    }
    setSubmitting(true);

    // Phase 1: this does NOT hit Paystack. It logs the payload and toasts.
    await initiatePaystackPayment({
      storeSlug: store.slug,
      network: pkg.network,
      sizeLabel: pkg.sizeLabel,
      sizeMb: pkg.sizeMb,
      amountPesewas: pkg.pricePesewas,
      phone: phone.trim(),
      email: email.trim(),
    });

    toast.show("Redirecting to payment… (Paystack integration pending)", "info");
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Confirm your bundle"
      subtitle="Review the details, then continue to payment."
      accentClass={style.strip}
    >
      <div className="surface rounded-xl2 p-4 space-y-2 text-sm">
        <Row label="Network" value={network.fullName} />
        <Row label="Data Size" value={pkg.sizeLabel} />
        <div className="flex items-center justify-between pt-1 border-t border-white/5">
          <span className="text-muted">Price</span>
          <span className={`font-display font-extrabold text-lg ${style.price}`}>
            {formatPesewas(pkg.pricePesewas)}
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <Field
          label="Phone Number"
          inputMode="numeric"
          placeholder="0541234567"
          hint="The number that will receive the data."
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <Field
          label="Email"
          type="email"
          placeholder="you@example.com"
          hint="For your payment receipt."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={close}
            className="rounded-lg surface py-2.5 text-sm font-semibold hover:border-white/20 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className={`rounded-lg py-2.5 text-sm font-bold transition disabled:opacity-60 ${style.button}`}
          >
            {submitting ? "Please wait…" : "Purchase"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
