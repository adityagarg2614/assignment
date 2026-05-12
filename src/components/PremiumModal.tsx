"use client";

import React from "react";
import { Crown, Check, X, Sparkles, Zap } from "lucide-react";

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: () => void;
  onStartTrial: () => void;
  trialAlreadyUsed: boolean;
}

const PremiumModal: React.FC<PremiumModalProps> = ({
  isOpen,
  onClose,
  onSubscribe,
  onStartTrial,
  trialAlreadyUsed,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md overflow-hidden rounded-4xl border border-white/70 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.28)] animate-in zoom-in-95 duration-200">

        {/* Header gradient */}
        <div className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-8 text-white">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2 transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="mx-auto mb-4 flex h-16 w-16 rotate-3 items-center justify-center rounded-2xl bg-amber-300 shadow-lg shadow-fuchsia-900/20">
            <Crown className="h-8 w-8 text-indigo-900" />
          </div>

          <div className="relative z-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-indigo-100/90">
              Premium Access
            </p>
            <h3 className="text-3xl font-bold">Upgrade to Pro</h3>
            <p className="mt-2 text-sm text-indigo-100">
              Unlock premium templates, cleaner exports, and a more polished sharing experience.
            </p>
          </div>

          <div className="absolute -left-10 top-6 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-10 right-8 h-32 w-32 rounded-full bg-fuchsia-200/20 blur-3xl" />
        </div>

        <div className="p-8">
          {/* Feature list */}
          <ul className="mb-6 space-y-3">
            {[
              "500+ Exclusive Premium Templates",
              "No Watermarks on Shared Cards",
              "High Definition Image Quality",
              "Early Access to Festival Cards",
              "Full Anniversary & Updesh collection",
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                <div className="rounded-full bg-emerald-100 p-1 shrink-0">
                  <Check className="h-3 w-3 text-emerald-600" />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          {/* Free Trial CTA */}
          {!trialAlreadyUsed && (
            <button
              onClick={() => { onStartTrial(); onClose(); }}
              className="group relative mb-3 w-full overflow-hidden rounded-2xl bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-4 py-4 font-bold text-white shadow-[0_16px_40px_rgba(99,102,241,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(99,102,241,0.45)] active:scale-[0.99]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Zap className="h-5 w-5 text-amber-300" />
                Start Free Trial — 7 Days
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          )}

          {trialAlreadyUsed && (
            <div className="mb-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-xs font-semibold text-amber-700">
              ✨ Free trial already activated — subscribe to keep access
            </div>
          )}

          {/* Subscribe button */}
          <button
            onClick={onSubscribe}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 font-bold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-slate-100 active:scale-[0.99]"
          >
            <span className="flex items-center justify-center gap-2">
              <Crown className="h-4 w-4 text-amber-500" />
              Subscribe for ₹99/mo
            </span>
          </button>

          <button
            onClick={onClose}
            className="mt-4 w-full text-sm font-medium text-slate-400 transition-colors hover:text-slate-600"
          >
            Maybe Later
          </button>

          {!trialAlreadyUsed && (
            <p className="mt-4 text-center text-[11px] text-slate-400">
              No credit card required for the free trial. Cancel anytime.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
