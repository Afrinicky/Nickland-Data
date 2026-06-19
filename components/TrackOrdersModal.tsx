"use client";

import { useState } from "react";
import { useToast } from "./ui/Toast";
import Modal from "./ui/Modal";
import Field from "./ui/Field";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function TrackOrdersModal({ open, onClose }: Props) {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const close = () => {
    setQuery("");
    setSearched(false);
    onClose();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      toast.show("Enter a phone number or order code.", "error");
      return;
    }
    // Phase 3 will query the backend for matching orders.
    setSearched(true);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Track Orders"
      subtitle="Find your orders by phone number or order code."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Field
          label="Phone number or order code"
          placeholder="0541234567 or NL-1234567890"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSearched(false);
          }}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-primary py-2.5 text-sm font-bold text-[#06262b] hover:brightness-110 transition"
        >
          Track Orders
        </button>
      </form>

      {searched && (
        <div className="surface rounded-xl2 p-5 mt-4 text-center">
          <p className="text-sm font-semibold">No orders to show yet</p>
          <p className="text-muted text-sm mt-1">
            Order tracking activates once the backend is connected (Phase 3).
            Your matching orders and their status will appear here.
          </p>
        </div>
      )}
    </Modal>
  );
}
