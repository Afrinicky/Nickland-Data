"use client";

import { forwardRef } from "react";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

/** Labeled text input with consistent styling and accessible association. */
const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, hint, id, className = "", ...props },
  ref
) {
  const inputId = id || `f-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        ref={ref}
        className={`w-full rounded-lg bg-black/20 border border-white/10 px-3.5 py-2.5 text-sm placeholder:text-slate-500 focus:border-primary transition ${className}`}
        {...props}
      />
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
});

export default Field;
