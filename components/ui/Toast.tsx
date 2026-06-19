"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircleIcon, AlertIcon, BoltIcon } from "./icons";

type ToastKind = "success" | "info" | "error";

interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
}

interface ToastApi {
  show: (message: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

const ICONS: Record<ToastKind, typeof BoltIcon> = {
  success: CheckCircleIcon,
  info: BoltIcon,
  error: AlertIcon,
};

const ACCENT: Record<ToastKind, string> = {
  success: "text-emerald-400",
  info: "text-primary",
  error: "text-telecel",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const show = useCallback((message: string, kind: ToastKind = "info") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, message }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 4200);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-4 inset-x-0 z-[60] flex flex-col items-center gap-2 px-4 pointer-events-none">
        {toasts.map((t) => {
          const Icon = ICONS[t.kind];
          return (
            <div
              key={t.id}
              role="status"
              className="surface pointer-events-auto w-full max-w-sm rounded-xl2 px-4 py-3 shadow-xl flex items-start gap-3 animate-fade-in"
            >
              <Icon className={`mt-0.5 shrink-0 ${ACCENT[t.kind]}`} />
              <p className="text-sm leading-snug">{t.message}</p>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
