"use client";

import { useState } from "react";
import type { AfaOffer, StoreConfig } from "@/lib/types";
import { formatPesewas } from "@/lib/format";
import { initiatePaystackPayment } from "@/lib/checkout";
import { useToast } from "./ui/Toast";
import Modal from "./ui/Modal";
import Field from "./ui/Field";

interface Props {
  open: boolean;
  onClose: () => void;
  offer: AfaOffer | null;
  store: StoreConfig;
}

const GH_PHONE = /^0\d{9}$/;

export default function AfaModal({ open, onClose, offer, store }: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    ghanaCardNumber: "",
    town: "",
    occupation: "",
    dateOfBirth: "",
  });
  const [submitting, setSubmitting] = useState(false);

  if (!offer) return null;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const close = () => {
    setForm({
      fullName: "",
      phone: "",
      ghanaCardNumber: "",
      town: "",
      occupation: "",
      dateOfBirth: "",
    });
    setSubmitting(false);
    onClose();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!GH_PHONE.test(form.phone.trim())) {
      toast.show("Enter a valid 10-digit Ghana number (e.g. 0541234567).", "error");
      return;
    }
    setSubmitting(true);

    // Phase 1 stub — logs payload, no Paystack call.
    await initiatePaystackPayment({
      storeSlug: store.slug,
      amountPesewas: offer.pricePesewas,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      ghanaCardNumber: form.ghanaCardNumber.trim(),
      town: form.town.trim(),
      occupation: form.occupation.trim(),
      dateOfBirth: form.dateOfBirth,
    });

    toast.show("Redirecting to payment… (Paystack integration pending)", "info");
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="AFA Registration"
      subtitle={`One-time fee ${formatPesewas(offer.pricePesewas)}`}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Full Name" placeholder="Kwame Mensah" value={form.fullName} onChange={set("fullName")} required />
        <Field label="Phone" inputMode="numeric" placeholder="0541234567" value={form.phone} onChange={set("phone")} required />
        <Field label="Ghana Card Number" placeholder="GHA-000000000-0" value={form.ghanaCardNumber} onChange={set("ghanaCardNumber")} required />
        <Field label="Town" placeholder="Kumasi" value={form.town} onChange={set("town")} required />
        <Field label="Occupation" placeholder="Trader" value={form.occupation} onChange={set("occupation")} required />
        <Field label="Date of Birth" type="date" value={form.dateOfBirth} onChange={set("dateOfBirth")} required />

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
            className="rounded-lg bg-primary py-2.5 text-sm font-bold text-[#06262b] hover:brightness-110 transition disabled:opacity-60"
          >
            {submitting ? "Please wait…" : "Register & Pay"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
