"use client";

import { SignInButton, useUser, UserButton } from "@clerk/nextjs";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ITemplate, Category } from "@/types";
import GreetingCard from "@/components/GreetingCard";
import PremiumModal from "@/components/PremiumModal";
import { ToastContainer, ToastData } from "@/components/Toast";
import GuestSessionButton from "@/components/GuestSessionButton";
import { useGuestProfile } from "@/hooks/useGuestProfile";
import { useFreeTrial } from "@/hooks/useFreeTrial";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Crown,
  Images,
  LogOut,
  Search,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  WandSparkles,
} from "lucide-react";

const CATEGORIES: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Shayari", value: "shayari" },
  { label: "Joke", value: "joke" },
  { label: "Birthday", value: "birthday" },
  { label: "Festival", value: "festival" },
  { label: "Updesh", value: "updesh" },
  { label: "Anniversary", value: "anniversary" },
];

const FEATURE_POINTS = [
  {
    title: "Choose a vibe",
    description: "Browse categories like birthday, festival, anniversary, and shayari.",
    icon: Images,
  },
  {
    title: "Personalize instantly",
    description: "Your name and profile photo are placed onto the design automatically.",
    icon: WandSparkles,
  },
  {
    title: "Share anywhere",
    description: "Preview, download, or send your card directly from one clean flow.",
    icon: Share2,
  },
];

export default function HomePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [templates, setTemplates] = useState<ITemplate[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const { profile: guestProfile, isLoaded: guestProfileLoaded } = useGuestProfile();

  const { isTrialActive, daysLeft, startTrial, hasTrialBeenUsed } = useFreeTrial();

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const handleStartTrial = useCallback(() => {
    startTrial();
    addToast({
      type: "trial",
      title: "🎉 Free Trial Activated!",
      message: "You now have 7 days of full premium access. Enjoy all exclusive templates!",
    });
  }, [startTrial, addToast]);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        setLoading(true);
        const res = await fetch(`/api/templates?category=${activeCategory}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setTemplates(data);
        }
      } catch (err) {
        console.error("Failed to fetch templates:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchTemplates();
  }, [activeCategory]);

  useEffect(() => {
    if (!isLoaded || user || !guestProfileLoaded) return;
    if (!guestProfile) {
      router.replace("/");
    }
  }, [guestProfile, guestProfileLoaded, isLoaded, router, user]);

  const handleTemplateClick = (template: ITemplate) => {
    const isPremiumUser = user?.publicMetadata?.isPremium === true;
    const hasAccess = isPremiumUser || isTrialActive;
    if (template.isPremium && !hasAccess) {
      setIsModalOpen(true);
    } else {
      router.push(`/card/${template._id}`);
    }
  };

  const premiumCount = useMemo(
    () => templates.filter((template) => template.isPremium).length,
    [templates]
  );

  const headline =
    activeCategory === "all"
      ? "Trending templates for every occasion"
      : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} templates`;

  if (!isLoaded || (!user && !guestProfileLoaded)) return null;

  const activeDisplayName = user?.firstName || guestProfile?.name || "Guest";
  const activeAvatarUrl = user?.imageUrl || guestProfile?.photoDataUrl || "";

  return (
    <main className="min-h-screen text-slate-900">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <PremiumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubscribe={() => {
          alert("Payment integration coming soon!");
          setIsModalOpen(false);
        }}
        onStartTrial={handleStartTrial}
        trialAlreadyUsed={hasTrialBeenUsed()}
      />

      <div className="absolute inset-x-0 top-0 -z-10 h-144 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.22),transparent_34%),radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_22%)]" />

      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 px-4 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 p-2.5 shadow-lg shadow-indigo-200">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-display bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-bold text-transparent">
                Wishify
              </h1>
              <p className="text-xs text-slate-500">Protected gallery experience</p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3 py-2 text-xs font-medium text-slate-500 shadow-sm md:flex">
            <Star className="h-3.5 w-3.5 text-amber-400" />
            {user ? "Signed-in home experience" : `${activeDisplayName}'s guest home`}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                {isTrialActive && !user.publicMetadata?.isPremium && (
                  <div className="hidden rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 md:inline-flex">
                    Trial: {daysLeft} day{daysLeft === 1 ? "" : "s"} left
                  </div>
                )}
                {user.publicMetadata?.isPremium ? (
                  <div className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                    <Crown className="h-3 w-3" />
                    PREMIUM
                  </div>
                ) : (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 md:inline-flex"
                  >
                    Go Premium
                  </button>
                )}
                <UserButton />
              </>
            ) : (
              <>
                <div className="hidden rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 md:inline-flex">
                  Guest Mode
                </div>
                <SignInButton mode="modal" fallbackRedirectUrl="/home">
                  <button className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 md:inline-flex">
                    Sign in
                  </button>
                </SignInButton>
                <GuestSessionButton
                  mode="end"
                  redirectTo="/"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-rose-200 hover:text-rose-600"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Exit guest
                </GuestSessionButton>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="px-4 pb-8 pt-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-4xl border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(99,102,241,0.12)] backdrop-blur xl:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600">
              <Sparkles className="h-3.5 w-3.5" />
              Personalized greeting studio
            </div>

            <h2 className="font-display mt-5 max-w-2xl text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Create greeting cards that feel thoughtful, modern, and easy to share.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Wishify turns templates into ready-to-send greetings using your profile photo and name, so the experience feels premium without becoming complicated.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  document
                    .getElementById("template-grid")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.15)] transition-all hover:-translate-y-0.5 hover:bg-slate-900"
              >
                Explore templates
                <ArrowRight className="h-4 w-4" />
              </button>

              {!user?.publicMetadata?.isPremium && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600"
                >
                  Unlock premium
                  <Crown className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Templates
                </p>
                <p className="font-display mt-2 text-3xl font-bold text-slate-900">
                  {templates.length || "--"}
                </p>
                <p className="mt-1 text-sm text-slate-500">Curated designs currently in view.</p>
              </div>
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Premium
                </p>
                <p className="font-display mt-2 text-3xl font-bold text-slate-900">
                  {premiumCount || "--"}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Exclusive options for standout cards.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Flow
                </p>
                <p className="font-display mt-2 text-3xl font-bold text-slate-900">3</p>
                <p className="mt-1 text-sm text-slate-500">Steps from selection to sharing.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-4xl border border-white/70 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-200">
                Why it works well
              </p>
              <h3 className="font-display mt-3 text-2xl font-bold">
                Simple enough to explain, polished enough to impress.
              </h3>
              <div className="mt-6 space-y-4">
                {FEATURE_POINTS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-3 rounded-[1.35rem] border border-white/10 bg-white/5 p-4"
                    >
                      <div className="mt-0.5 rounded-2xl bg-white/10 p-2">
                        <Icon className="h-4 w-4 text-indigo-200" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-4xl border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(99,102,241,0.12)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Current focus
                  </p>
                  <p className="font-display mt-2 text-2xl font-bold text-slate-900">
                    {headline}
                  </p>
                </div>
                <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Premium cards", "Instant personalization", "HD export"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-2">
        <div className="mx-auto max-w-6xl rounded-4xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Browse by category
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Switch between moments without losing the clean shopping-like flow.
              </p>
            </div>
            <div className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 md:inline-flex">
              {CATEGORIES.length} categories
            </div>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "rounded-full px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                  activeCategory === cat.value
                    ? "bg-slate-950 text-white shadow-[0_12px_30px_rgba(15,23,42,0.16)]"
                    : "border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl rounded-4xl border border-white/70 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.12)] backdrop-blur">
          <div className="grid gap-4 md:grid-cols-3">
            {FEATURE_POINTS.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-100 bg-slate-50 p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white p-2.5 shadow-sm">
                      <Icon className="h-4 w-4 text-indigo-600" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="template-grid" className="px-4 pb-10 pt-2">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600">
                <TrendingUp className="h-3.5 w-3.5" />
                Browse collection
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
                {headline}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Each card keeps the experience focused: choose, preview, and share.
              </p>
            </div>

            <div className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-500">
              {loading ? "Loading templates..." : `${templates.length} templates available`}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-4xl border border-white/70 bg-white p-3 shadow-sm"
                >
                  <div className="aspect-4/5 animate-pulse rounded-3xl bg-slate-200" />
                  <div className="mt-4 h-4 w-2/3 animate-pulse rounded-full bg-slate-200" />
                  <div className="mt-2 h-3 w-1/3 animate-pulse rounded-full bg-slate-100" />
                </div>
              ))}
            </div>
          ) : templates.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {templates.map((template) => (
                <div
                  key={template._id}
                  className="group cursor-pointer rounded-4xl border border-white/70 bg-white/90 p-3 shadow-[0_20px_45px_rgba(148,163,184,0.16)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(99,102,241,0.18)]"
                  onClick={() => handleTemplateClick(template)}
                >
                  <GreetingCard
                    template={template}
                    displayName={activeDisplayName}
                    avatarURL={activeAvatarUrl}
                    className="overflow-hidden rounded-3xl shadow-md transition-shadow group-hover:shadow-xl"
                  />
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-semibold text-slate-800">
                        {template.title}
                      </h4>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                        {template.category}
                      </p>
                    </div>
                    <div className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-500 transition-colors group-hover:border-indigo-200 group-hover:text-indigo-600">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-3xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    <span>{template.isPremium ? "Premium design" : "Free to use"}</span>
                    <span className="font-semibold text-slate-700">
                      {template.isTrending ? "Trending" : "Fresh pick"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-4xl border border-dashed border-slate-200 bg-white/70 px-6 py-20 text-center text-slate-400">
              <Search className="mb-4 h-12 w-12 opacity-20" />
              <p className="font-display text-2xl font-bold text-slate-700">
                No templates found
              </p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Try switching to another category to see more greeting styles.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-white/70 bg-white/80 px-4 py-8 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-slate-900">Wishify</p>
            <p className="mt-1">
              Personalized greetings that feel beautiful without feeling complicated.
            </p>
          </div>
          <p>© 2026 Wishify Greetings. Crafted for quick sharing and clean storytelling.</p>
        </div>
      </footer>
    </main>
  );
}
