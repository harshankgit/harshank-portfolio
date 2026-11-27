"use client";

import { useSyncExternalStore } from "react";

/** The clock is not a subscribable store — month changes never arrive mid-visit. */
const subscribe = () => () => {};

/**
 * Resolve a clock-dependent string that must differ between the prerender and
 * the live page.
 *
 * A prerender may not read `new Date()` (the value would be frozen into the
 * static HTML), so the build emits `prerendered` and React swaps in `live`
 * right after hydration. This is the sanctioned way to express that split: no
 * setState-in-effect, and no hydration mismatch warning.
 *
 * Both callbacks must be pure and return value-equal strings across calls,
 * which they are — they are derived purely from the calendar.
 */
export function useLiveValue(live: () => string, prerendered: () => string): string {
  return useSyncExternalStore(subscribe, live, prerendered);
}
