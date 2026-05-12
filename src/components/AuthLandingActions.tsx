"use client";

import Link from "next/link";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { ArrowRight, UserRound, WandSparkles } from "lucide-react";
import GuestSessionButton from "@/components/GuestSessionButton";

interface AuthLandingActionsProps {
  hasSession: boolean;
}

export default function AuthLandingActions({
  hasSession,
}: AuthLandingActionsProps) {
  return (
    <div className="mt-8 flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SignInButton mode="modal" fallbackRedirectUrl="/home">
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.15)] transition-all hover:-translate-y-0.5 hover:bg-slate-900">
            Login with Clerk
            <ArrowRight className="h-4 w-4" />
          </button>
        </SignInButton>

        <SignUpButton mode="modal" fallbackRedirectUrl="/home">
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600">
            Create account
            <WandSparkles className="h-4 w-4" />
          </button>
        </SignUpButton>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <GuestSessionButton
          mode="start"
          redirectTo="/home"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-6 py-3 text-sm font-semibold text-amber-800 transition-all hover:-translate-y-0.5 hover:bg-amber-100"
        >
          <UserRound className="h-4 w-4" />
          Continue as guest
        </GuestSessionButton>

        {hasSession && (
          <Link
            href="/home"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            Continue to home
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
        <span>Direct URLs:</span>
        <Link href="/sign-in" className="font-medium text-indigo-600 hover:text-indigo-700">
          /sign-in
        </Link>
        <Link href="/sign-up" className="font-medium text-indigo-600 hover:text-indigo-700">
          /sign-up
        </Link>
      </div>
    </div>
  );
}
