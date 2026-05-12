"use client";

import React, { useState } from "react";
import { Share2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShareButtonProps {
  canvas: HTMLCanvasElement | null;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ canvas, className }) => {
  const [sharing, setSharing] = useState(false);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    if (!canvas) return;

    setSharing(true);
    try {
      // Wrap toBlob in a Promise so async/await works correctly
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) return;

      const file = new File([blob], "greeting.png", { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "My Personalized Greeting",
          text: "Check out this personalized greeting I made! 🎉",
          files: [file],
        });
      } else {
        // Fallback: trigger download
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "greeting.png";
        a.click();
        URL.revokeObjectURL(url);
      }

      setShared(true);
      setTimeout(() => setShared(false), 3000);
    } catch (err: unknown) {
      // AbortError means the user dismissed the share sheet — not a real error
      if (err instanceof Error && err.name === "AbortError") return;
      console.error("Sharing failed:", err);
    } finally {
      setSharing(false);
    }
  };

  return (
    <button
      onClick={handleShare}
      disabled={!canvas || sharing}
      className={cn(
        "flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-bold transition-all",
        shared
          ? "bg-emerald-500 text-white"
          : "bg-slate-950 text-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] hover:-translate-y-0.5 hover:bg-slate-900",
        !canvas && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {shared ? (
        <>
          <CheckCircle2 className="h-5 w-5" />
          Shared!
        </>
      ) : sharing ? (
        <>
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Preparing...
        </>
      ) : (
        <>
          <Share2 className="h-5 w-5" />
          Share Wish
        </>
      )}
    </button>
  );
};

export default ShareButton;
