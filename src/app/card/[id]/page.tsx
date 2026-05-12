"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ITemplate } from "@/types";
import GreetingCard from "@/components/GreetingCard";
import ShareButton from "@/components/ShareButton";
import { useGuestProfile } from "@/hooks/useGuestProfile";
import { ArrowLeft, Download, Info, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function CardDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { profile: guestProfile, isLoaded: guestProfileLoaded } = useGuestProfile();
  const [template, setTemplate] = useState<ITemplate | null>(null);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTemplate() {
      try {
        const res = await fetch("/api/templates");
        const templates = await res.json();
        const found = templates.find((t: ITemplate) => t._id === id);
        if (found) {
          setTemplate(found);
        }
      } catch (err) {
        console.error("Failed to fetch template:", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchTemplate();
  }, [id]);

  useEffect(() => {
    if (!isLoaded || user || !guestProfileLoaded) return;
    if (!guestProfile) {
      router.replace("/");
    }
  }, [guestProfile, guestProfileLoaded, isLoaded, router, user]);

  if (!isLoaded || loading || (!user && !guestProfileLoaded)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
        <Skeleton className="aspect-4/5 w-full max-w-sm rounded-4xl" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <p className="mb-4 text-slate-500">Template not found</p>
        <button
          onClick={() => router.push("/home")}
          className="font-bold text-indigo-600"
        >
          Go Back
        </button>
      </div>
    );
  }

  const activeDisplayName = user?.firstName || guestProfile?.name || "Guest";
  const activeAvatarUrl = user?.imageUrl || guestProfile?.photoDataUrl || "";

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_26%),linear-gradient(180deg,#0f172a_0%,#111827_45%,#1e293b_100%)] px-4 py-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            onClick={() => router.push("/home")}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to gallery
          </button>
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300 md:inline-flex">
            Preview Studio
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-4xl border border-white/10 bg-white/8 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <GreetingCard
              template={template}
              displayName={activeDisplayName}
              avatarURL={activeAvatarUrl}
              className="overflow-hidden rounded-[1.75rem] shadow-2xl"
              onGenerated={setCanvas}
            />
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-4xl border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-100">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to share
              </div>
              <h1 className="font-display mt-4 text-3xl font-bold">{template.title}</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                This preview automatically combines the selected template with your
                profile name and avatar, keeping the personalization flow clear and
                easy to demo.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Category
                  </p>
                  <p className="mt-2 text-sm font-semibold capitalize text-white">
                    {template.category}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Access
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {template.isPremium ? "Premium" : "Free"}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Export
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">PNG download</p>
                </div>
              </div>
            </div>

            <div className="rounded-4xl border border-white/10 bg-white p-6 text-slate-900 shadow-[0_22px_60px_rgba(15,23,42,0.22)]">
              <h2 className="font-display text-2xl font-bold">Share or download</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                The output is already prepared for quick social sharing or high-quality
                export.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <ShareButton canvas={canvas} className="w-full py-4 text-base" />

                <button
                  onClick={() => {
                    if (canvas) {
                      const url = canvas.toDataURL("image/png");
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "greeting.png";
                      a.click();
                    }
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 py-4 font-bold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-slate-100"
                >
                  <Download className="h-5 w-5" />
                  Download HD
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[1.7rem] border border-indigo-300/10 bg-indigo-400/10 p-5">
              <div className="rounded-2xl bg-white/10 p-2">
                <Info className="h-5 w-5 text-indigo-200" />
              </div>
              <p className="text-sm leading-6 text-slate-300">
                Your name and photo are pulled either from the signed-in profile or from
                the guest setup you completed before entering the app, so the personalization
                flow stays clear and easy to explain during a walkthrough.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
