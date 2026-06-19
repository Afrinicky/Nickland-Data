"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./icons";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Optional small line under the title. */
  subtitle?: string;
  children: React.ReactNode;
  /** Accent strip color token, defaults to primary. */
  accentClass?: string;
}

/**
 * Accessible modal: focus trap-ish (focuses first field), Escape to close,
 * click-backdrop to close, body scroll lock, reduced-motion friendly.
 */
export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  accentClass = "bg-primary",
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Move focus into the panel.
    const t = setTimeout(() => {
      const focusable = panelRef.current?.querySelector<HTMLElement>(
        "input, textarea, select, button"
      );
      focusable?.focus();
    }, 20);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="surface relative w-full sm:max-w-md rounded-t-xl2 sm:rounded-xl2 max-h-[92vh] overflow-y-auto animate-scale-in shadow-2xl"
      >
        <div className={`h-1.5 w-full ${accentClass} rounded-t-xl2`} />
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-display-sm">{title}</h2>
              {subtitle && (
                <p className="text-muted text-sm mt-1">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-lg p-2 text-muted hover:bg-white/5 hover:text-slate-100 transition"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
