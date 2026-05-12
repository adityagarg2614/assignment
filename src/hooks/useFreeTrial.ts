import { useCallback, useEffect, useState } from "react";

const TRIAL_KEY = "wishify_trial_started_at";
const TRIAL_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function useFreeTrial() {
  const [isTrialActive, setIsTrialActive] = useState(false);
  const [trialExpiresAt, setTrialExpiresAt] = useState<Date | null>(null);
  const [daysLeft, setDaysLeft] = useState(0);

  const check = useCallback(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(TRIAL_KEY);
    if (!raw) { setIsTrialActive(false); return; }

    const startedAt = parseInt(raw, 10);
    const expiresAt = startedAt + TRIAL_DURATION_MS;
    const now = Date.now();

    if (now < expiresAt) {
      const ms = expiresAt - now;
      const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
      setIsTrialActive(true);
      setTrialExpiresAt(new Date(expiresAt));
      setDaysLeft(days);
    } else {
      // Trial expired
      localStorage.removeItem(TRIAL_KEY);
      setIsTrialActive(false);
      setTrialExpiresAt(null);
      setDaysLeft(0);
    }
  }, []);

  useEffect(() => {
    check();
    // Re-check every minute
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [check]);

  const startTrial = useCallback(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(TRIAL_KEY)) return; // already started
    localStorage.setItem(TRIAL_KEY, String(Date.now()));
    check();
  }, [check]);

  const hasTrialBeenUsed = useCallback(() => {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem(TRIAL_KEY);
  }, []);

  return { isTrialActive, trialExpiresAt, daysLeft, startTrial, hasTrialBeenUsed };
}
