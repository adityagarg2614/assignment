"use client";

import { useCallback, useEffect, useState } from "react";

export const GUEST_PROFILE_STORAGE_KEY = "wishify_guest_profile_v1";

export interface GuestProfile {
  name: string;
  photoDataUrl: string;
}

export function useGuestProfile() {
  const [profile, setProfile] = useState<GuestProfile | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const raw = localStorage.getItem(GUEST_PROFILE_STORAGE_KEY);
      if (raw) {
        setProfile(JSON.parse(raw) as GuestProfile);
      }
    } catch (error) {
      console.error("Failed to read guest profile:", error);
      localStorage.removeItem(GUEST_PROFILE_STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveProfile = useCallback((nextProfile: GuestProfile) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(GUEST_PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    setProfile(nextProfile);
  }, []);

  const clearProfile = useCallback(() => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(GUEST_PROFILE_STORAGE_KEY);
    setProfile(null);
  }, []);

  return {
    profile,
    isLoaded,
    saveProfile,
    clearProfile,
  };
}
