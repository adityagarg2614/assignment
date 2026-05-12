"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GUEST_PROFILE_STORAGE_KEY } from "@/hooks/useGuestProfile";

interface GuestSessionButtonProps {
  mode: "start" | "end";
  className?: string;
  children: React.ReactNode;
  redirectTo: string;
}

export default function GuestSessionButton({
  mode,
  className,
  children,
  redirectTo,
}: GuestSessionButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    try {
      setLoading(true);
      await fetch("/api/guest-session", {
        method: mode === "start" ? "POST" : "DELETE",
      });
      if (mode === "end" && typeof window !== "undefined") {
        localStorage.removeItem(GUEST_PROFILE_STORAGE_KEY);
      }
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      console.error("Guest session update failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleClick} disabled={loading} className={className}>
      {loading ? "Please wait..." : children}
    </button>
  );
}
