/** inactivityLogout: Unit tests for the inactivity auto-logout hook (timer expiry, activity resets, cross-tab activity, reopened tabs). */

import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  hasInactivityExpired,
  markUserActive,
  useInactivityLogout,
} from '../design-system/useInactivityLogout';

const TIMEOUT_MS = 15 * 60_000;
const STORAGE_KEY = 'visatrack.last_activity_at';

describe('useInactivityLogout', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('logs out once the timeout passes with no activity', () => {
    const onTimeout = vi.fn();
    renderHook(() => useInactivityLogout(true, TIMEOUT_MS, onTimeout));

    act(() => vi.advanceTimersByTime(TIMEOUT_MS - 1));
    expect(onTimeout).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(onTimeout).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it.each(['mousemove', 'keydown', 'click', 'scroll', 'touchstart'])('resets the timer on %s', (eventName) => {
    const onTimeout = vi.fn();
    renderHook(() => useInactivityLogout(true, TIMEOUT_MS, onTimeout));

    act(() => vi.advanceTimersByTime(TIMEOUT_MS - 60_000));
    act(() => {
      document.dispatchEvent(new Event(eventName));
    });
    act(() => vi.advanceTimersByTime(60_000));
    expect(onTimeout).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(TIMEOUT_MS));
    expect(onTimeout).toHaveBeenCalledTimes(1);
  });

  it('stays signed in while another tab records activity', () => {
    const onTimeout = vi.fn();
    renderHook(() => useInactivityLogout(true, TIMEOUT_MS, onTimeout));

    act(() => vi.advanceTimersByTime(TIMEOUT_MS - 1_000));
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    act(() => vi.advanceTimersByTime(1_000));

    expect(onTimeout).not.toHaveBeenCalled();
  });

  it('does nothing while signed out', () => {
    const onTimeout = vi.fn();
    renderHook(() => useInactivityLogout(false, TIMEOUT_MS, onTimeout));

    act(() => vi.advanceTimersByTime(TIMEOUT_MS * 2));
    expect(onTimeout).not.toHaveBeenCalled();
  });

  it('stops the timer when unmounted', () => {
    const onTimeout = vi.fn();
    const { unmount } = renderHook(() => useInactivityLogout(true, TIMEOUT_MS, onTimeout));

    unmount();
    act(() => vi.advanceTimersByTime(TIMEOUT_MS * 2));
    expect(onTimeout).not.toHaveBeenCalled();
  });
});

describe('hasInactivityExpired', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is false when there is no recorded activity', () => {
    expect(hasInactivityExpired(TIMEOUT_MS)).toBe(false);
  });

  it('is false for a tab reopened within the window and true after it', () => {
    markUserActive();

    vi.advanceTimersByTime(TIMEOUT_MS - 1);
    expect(hasInactivityExpired(TIMEOUT_MS)).toBe(false);

    vi.advanceTimersByTime(1);
    expect(hasInactivityExpired(TIMEOUT_MS)).toBe(true);
  });
});
