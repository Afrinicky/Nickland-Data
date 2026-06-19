"use client";

import { useState } from "react";
import { useToast } from "./ui/Toast";
import Modal from "./ui/Modal";
import Field from "./ui/Field";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function VerifyPaymentModal({ open, onClose }: Props) {
  const toast = useToast();
  const [reference, setReference] = useState("");

  const close = () => {
    setReference("");
    onClose();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim()) {
      toast.show("Enter the transaction reference from your receipt.", "error");
      return;
    }
    // Phase 2 will verify against Paystack's verify endpoint.
    toast.show("Verification will be available once payments go live (Phase 2).", "info");
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Verify Payment"
      subtitle="Made payment but the order didn't go through?"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Field
          label="Transaction Reference"
          placeholder="e.g. NL-1234567890 or Paystack ref"
          hint="Find this in your payment receipt or SMS."
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />

        <div className="surface rounded-xl2 p-4">
          <p className="text-sm font-semibold mb-2">How recovery works</p>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-muted">
            <li>Enter the reference from your payment receipt.</li>
            <li>We check the payment status with Paystack.</li>
            <li>If it was paid, we re-trigger delivery of your bundle.</li>
            <li>Still stuck? Contact support via WhatsApp with your reference.</li>
          </ol>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary py-2.5 text-sm font-bold text-[#06262b] hover:brightness-110 transition"
        >
          Verify Payment
        </button>
      </form>
    </Modal>
  );
}
