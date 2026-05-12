import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import AuthLandingActions from "@/components/AuthLandingActions";

export default async function LandingPage() {
  const { userId } = await auth();
  const cookieStore = await cookies();
  const isGuest = cookieStore.get("wishify_guest")?.value === "1";
  const hasSession = Boolean(userId || isGuest);

  return (
    <main className="min-h-screen overflow-hidden px-4 py-6 text-slate-900 md:px-6 md:py-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-168 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.22),transparent_34%),radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_22%),linear-gradient(180deg,#fbfcff_0%,#f6f7fb_100%)]" />
      <div className="absolute -left-24 top-24 -z-10 h-56 w-56 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="absolute -bottom-16 -right-16 -z-10 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/70 bg-white/80 px-5 py-4 shadow-[0_10px_40px_rgba(148,163,184,0.12)] backdrop-blur-xl">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 p-2.5 shadow-lg shadow-indigo-200">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-bold text-transparent">
              Wishify
            </h1>
            <p className="truncate text-xs text-slate-500">
              AI greeting cards with a polished auth-first flow
            </p>
          </div>
        </div>

        {hasSession && (
          <Link
            href="/home"
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 md:inline-flex"
          >
            Continue to /home
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      <section className="mx-auto mt-8 max-w-6xl">
        <div className="rounded-4xl border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(99,102,241,0.12)] backdrop-blur md:p-8 lg:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600">
            <ShieldCheck className="h-3.5 w-3.5" />
            Login To Continue
          </div>

          <h2 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            Beautiful greeting cards start with one clean entry point.
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
            Sign in with Clerk, create an account, or continue as guest. Once you
            enter, the full Wishify experience lives at{" "}
            <span className="font-semibold text-indigo-600">/home</span> with
            personalized cards, premium templates, and a simple sharing flow.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Simple interview flow", "Protected home page", "Guest mode supported"].map(
              (label) => (
                <span
                  key={label}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  {label}
                </span>
              )
            )}
          </div>

          <AuthLandingActions hasSession={hasSession} />
        </div>
      </section>
    </main>
  );
}
