"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Sparkles, UserRound, X } from "lucide-react";
import GreetingCard from "@/components/GreetingCard";
import { GuestProfile, useGuestProfile } from "@/hooks/useGuestProfile";
import { ITemplate } from "@/types";

const previewTemplate: ITemplate = {
  _id: "guest-preview",
  title: "Preview Card",
  category: "birthday",
  backgroundURL: "/templates/birthday.png",
  isPremium: false,
  isTrending: true,
  overlayConfig: {
    namePosition: { x: 120, y: 20 },
    avatarPosition: { x: 20, y: 20 },
    avatarSize: 120,
    fontFamily: "Inter, sans-serif",
    fontSize: 32,
    fontColor: "#FFFFFF",
  },
};

interface GuestOnboardingButtonProps {
  className?: string;
  children: React.ReactNode;
  redirectTo: string;
}

async function fileToSquareDataUrl(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read image"));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });

  const size = 320;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not prepare image preview");

  const minSide = Math.min(image.width, image.height);
  const sx = (image.width - minSide) / 2;
  const sy = (image.height - minSide) / 2;

  ctx.drawImage(image, sx, sy, minSide, minSide, 0, 0, size, size);
  return canvas.toDataURL("image/jpeg", 0.9);
}

export default function GuestOnboardingButton({
  className,
  children,
  redirectTo,
}: GuestOnboardingButtonProps) {
  const router = useRouter();
  const { saveProfile } = useGuestProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [error, setError] = useState("");

  const previewName = useMemo(() => name.trim() || "Your Name", [name]);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setError("");
      const prepared = await fileToSquareDataUrl(file);
      setPhotoDataUrl(prepared);
    } catch (uploadError) {
      console.error("Guest image upload failed:", uploadError);
      setError("Please upload a valid profile photo.");
    }
  };

  const handleContinue = async () => {
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!photoDataUrl) {
      setError("Please upload your profile photo.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const nextProfile: GuestProfile = {
        name: name.trim(),
        photoDataUrl,
      };

      saveProfile(nextProfile);

      await fetch("/api/guest-session", {
        method: "POST",
      });

      setOpen(false);
      router.push(redirectTo);
      router.refresh();
    } catch (submitError) {
      console.error("Guest onboarding failed:", submitError);
      setError("Could not start guest mode. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div className="fixed inset-0 z-120 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md">
          <div className="w-full max-w-5xl overflow-hidden rounded-4xl border border-white/70 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-6 text-white md:p-8">
                <button
                  onClick={() => setOpen(false)}
                  className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2 transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    Guest Preview
                  </div>

                  <h3 className="font-display mt-5 text-3xl font-bold">
                    Add your name and photo first
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-indigo-100">
                    Your uploaded profile photo will appear inside the small top-left
                    circle on every greeting card preview.
                  </p>

                  <div className="mt-6 max-w-sm rounded-[1.6rem] border border-white/15 bg-white/10 p-3 backdrop-blur">
                    <GreetingCard
                      template={previewTemplate}
                      displayName={previewName}
                      avatarURL={photoDataUrl}
                      className="overflow-hidden rounded-[1.4rem]"
                    />
                  </div>
                </div>

                <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -bottom-12 right-8 h-40 w-40 rounded-full bg-fuchsia-300/20 blur-3xl" />
              </div>

              <div className="p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Guest Setup
                </p>
                <h4 className="font-display mt-2 text-2xl font-bold text-slate-900">
                  Personalize before entering /home
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  This makes guest mode feel complete, and it also gives you a better
                  interview story because personalization starts immediately.
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Your name
                    </label>
                    <div className="relative">
                      <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter your display name"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-indigo-300 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Profile photo
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-left transition-all hover:border-indigo-300 hover:bg-white"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {photoDataUrl ? "Profile photo selected" : "Upload your photo"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Use a clear face photo for the best greeting-card preview.
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white p-2.5 shadow-sm">
                        <ImagePlus className="h-4 w-4 text-indigo-600" />
                      </div>
                    </button>
                  </div>

                  {error && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleContinue}
                      disabled={loading}
                      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.15)] transition-all hover:-translate-y-0.5 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? "Preparing guest mode..." : "Continue as guest"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-slate-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
