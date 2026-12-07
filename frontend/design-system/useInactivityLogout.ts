/** useInactivityLogout: Signs the user out after a period with no mouse, keyboard, scroll, or touch activity. The last activity time is kept in localStorage so it is shared by every open tab and survives a reload. */

import { useEffect, useRef } from 'react';

const LAST_ACTIVITY_STORAGE_KEY = 'visatrack.last_activity_at';
const ACTIVITY_EVENTS = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'] as const;
const DEFAULT_TIMEOUT_MINUTES = 30;
// Activity is recorded at most once per interval, so a burst of mousemove or scroll events
// costs a single localStorage write and never causes a React render.
const ACTIVITY_THROTTLE_MS = 5_000;

export const INACTIVITY_LOGOUT_MESSAGE = 'You have been logged out due to inactivity.';

export function getInactivityTimeoutMs(): number {
  const minutes = Number(process.env.NEXT_PUBLIC_INACTIVITY_TIMEOUT_MINUTES);
  const timeoutMinutes = Number.isFinite(minutes) && minutes > 0 ? minutes : DEFAULT_TIMEOUT_MINUTES;
  return timeoutMinutes * 60_000;
}

function readLastActivity(): number | null {
  const value = Number(window.localStorage.getItem(LAST_ACTIVITY_STORAGE_KEY));
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** Records "now" as the last activity. Call after a fresh sign-in so an old timestamp is not reused. */
export function markUserActive(): void {
  window.localStorage.setItem(LAST_ACTIVITY_STORAGE_KEY, String(Date.now()));
}

/** True when a previous visit went idle for longer than the timeout (e.g. the tab was closed and reopened later). */
export function hasInactivityExpired(timeoutMs: number): boolean {
  const lastActivity = readLastActivity();
  return lastActivity !== null && Date.now() - lastActivity >= timeoutMs;
}

export function clearLastActivity(): void {
  window.localStorage.removeItem(LAST_ACTIVITY_STORAGE_KEY);
}

export function useInactivityLogout(enabled: boolean, timeoutMs: number, onTimeout: () => void): void {
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let timerId: number | undefined;
    let lastRecordedAt = 0;

    const recordActivity = () => {
      const now = Date.now();
      if (now - lastRecordedAt < ACTIVITY_THROTTLE_MS) {
        return;
      }
      lastRecordedAt = now;
      window.localStorage.setItem(LAST_ACTIVITY_STORAGE_KEY, String(now));
    };

    // Rather than restarting a timer on every event, wake up when the session could first
    // expire, re-read the latest activity (possibly from another tab), and sleep again if needed.
    const checkForTimeout = () => {
      window.clearTimeout(timerId);
      let lastActivity = readLastActivity();
      if (lastActivity === null) {
        markUserActive();
        lastActivity = Date.now();
      }

      const remainingMs = lastActivity + timeoutMs - Date.now();
      if (remainingMs <= 0) {
        clearLastActivity();
        onTimeoutRef.current();
        return;
      }
      timerId = window.setTimeout(checkForTimeout, remainingMs);
    };

    // Browsers delay timers in background tabs, so check again as soon as the tab is visible.
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkForTimeout();
      }
    };

    // Capture phase so scrolling inside nested containers (which does not bubble) is seen too.
    const listenerOptions = { capture: true, passive: true };
    for (const eventName of ACTIVITY_EVENTS) {
      document.addEventListener(eventName, recordActivity, listenerOptions);
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    checkForTimeout();

    return () => {
      window.clearTimeout(timerId);
      for (const eventName of ACTIVITY_EVENTS) {
        document.removeEventListener(eventName, recordActivity, listenerOptions);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled, timeoutMs]);
}
