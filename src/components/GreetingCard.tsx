"use client";

import React, { useEffect, useRef, useState } from "react";
import { Crown } from "lucide-react";
import { generateGreetingCard } from "@/utils/generateCard";
import { ITemplate } from "@/types";
import { Skeleton } from "./ui/skeleton";

interface GreetingCardProps {
  template: ITemplate;
  displayName: string;
  avatarURL: string;
  className?: string;
  onGenerated?: (canvas: HTMLCanvasElement) => void;
}

const GreetingCard: React.FC<GreetingCardProps> = ({
  template,
  displayName,
  avatarURL,
  className,
  onGenerated,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function render() {
      try {
        setLoading(true);
        setError(null);

        const canvas = await generateGreetingCard({
          backgroundURL: template.backgroundURL,
          avatarURL:
            avatarURL ||
            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%236366f1'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='40' fill='white' text-anchor='middle' dominant-baseline='central'%3EU%3C/text%3E%3C/svg%3E",
          displayName: displayName || "User",
          config: template.overlayConfig,
        });

        if (isMounted && containerRef.current) {
          containerRef.current.innerHTML = "";
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.style.display = "block";
          canvas.style.borderRadius = "8px";
          containerRef.current.appendChild(canvas);
          onGenerated?.(canvas);
        }
      } catch (err) {
        console.error("Render error:", err);
        if (isMounted) {
          setError("Failed to render card");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    render();

    return () => {
      isMounted = false;
    };
  }, [template, displayName, avatarURL, onGenerated]);

  return (
    <div className={`relative w-full aspect-4/5 ${className}`}>
      {loading && <Skeleton className="h-full w-full rounded-4xl" />}
      {error && (
        <div className="flex h-full w-full items-center justify-center rounded-4xl bg-rose-50 p-4 text-center text-rose-500">
          {error}
        </div>
      )}
      <div ref={containerRef} className={loading ? "hidden" : "block"} />
      {template.isPremium && (
        <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-amber-200 bg-white/92 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-amber-700 shadow-lg backdrop-blur">
          <Crown className="h-3.5 w-3.5 fill-current" />
          PREMIUM
        </div>
      )}
    </div>
  );
};

export default GreetingCard;
