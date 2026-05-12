"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Crown, X } from "lucide-react";

export interface ToastData {
  id: string;
  type: "trial" | "success" | "error";
  title: string;
  message: string;
}

interface ToastProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Animate in
    const inTimer = setTimeout(() => setVisible(true), 10);
    // Auto-dismiss after 5s
    const outTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(toast.id), 400);
    }, 5000);
    return () => {
      clearTimeout(inTimer);
      clearTimeout(outTimer);
    };
  }, [toast.id, onDismiss]);

  const isTrial = toast.type === "trial";

  return (
    <div
      className={`pointer-events-auto flex w-full max-w-sm items-start gap-4 overflow-hidden rounded-3xl border p-4 shadow-[0_24px_60px_rgba(15,23,42,0.22)] transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        } ${isTrial
          ? "border-amber-200/60 bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white"
          : "border-white/70 bg-white text-slate-900"
        }`}
    >
      {/* Icon */}
      <div
        className={`mt-0.5 shrink-0 rounded-2xl p-2 ${isTrial ? "bg-amber-300/30" : "bg-emerald-100"
          }`}
      >
        {isTrial ? (
          <Crown
            className={`h-5 w-5 ${isTrial ? "text-amber-200" : "text-emerald-600"}`}
          />
        ) : (
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold ${isTrial ? "text-white" : "text-slate-900"}`}>
          {toast.title}
        </p>
        <p
          className={`mt-0.5 text-xs leading-5 ${isTrial ? "text-indigo-100" : "text-slate-500"
            }`}
        >
          {toast.message}
        </p>

        {isTrial && (
          <div className="mt-3 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-full origin-left animate-[shrink_5s_linear_forwards] rounded-full bg-amber-300" />
            </div>
            <span className="text-[10px] font-semibold text-indigo-100">7 days free</span>
          </div>
        )}
      </div>

      {/* Close */}
      <button
        onClick={() => {
          setVisible(false);
          setTimeout(() => onDismiss(toast.id), 400);
        }}
        className={`shrink-0 rounded-full p-1.5 transition-colors ${isTrial ? "hover:bg-white/20 text-white/70" : "hover:bg-slate-100 text-slate-400"
          }`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

/* ─── Toast Container ─────────────────────────────── */
interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => (
  <div className="pointer-events-none fixed bottom-6 right-4 z-200 flex flex-col items-end gap-3 md:right-6">
    {toasts.map((t) => (
      <Toast key={t.id} toast={t} onDismiss={onDismiss} />
    ))}
  </div>
);
