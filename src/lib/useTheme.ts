"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "harshank-theme";

/**
 * Tiny external store for the colour theme.
 *
 * `useSyncExternalStore` is used rather than useState + useEffect so that
 * nothing sets state during an effect (the lint rule the rest of this
 * codebase also respects) and so the server render is deterministic:
 * the prerendered HTML is always the dark theme, and React swaps in the
 * real value immediately after hydration if the visitor prefers light.
 */
const listeners = new Set<() => void>();
let snapshot: Theme | null = null;

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    // Safari in private mode throws on localStorage access.
    return null;
  }
}

export function resolveTheme(): Theme {
  return storedTheme() ?? systemTheme();
}

function apply(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;

  root.classList.add("theme-switching");
  window.setTimeout(() => root.classList.remove("theme-switching"), 320);
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  const media = window.matchMedia("(prefers-color-scheme: light)");
  const onSystemChange = () => {
    // An explicit choice always wins over the OS setting.
    if (storedTheme()) return;
    snapshot = systemTheme();
    apply(snapshot);
    for (const listener of listeners) listener();
  };
  media.addEventListener("change", onSystemChange);

  return () => {
    listeners.delete(onChange);
    media.removeEventListener("change", onSystemChange);
  };
}

function getSnapshot(): Theme {
  snapshot ??= resolveTheme();
  return snapshot;
}

function getServerSnapshot(): Theme {
  return "dark";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next: Theme) => {
    snapshot = next;
    apply(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Preference simply will not persist; the toggle still works.
    }
    for (const listener of listeners) listener();
  }, []);

  const toggle = useCallback(() => {
    setTheme(getSnapshot() === "dark" ? "light" : "dark");
  }, [setTheme]);

  return { theme, setTheme, toggle };
}

/**
 * Runs before first paint (injected as a blocking inline script) so the
 * chosen theme is already on <html> and there is no flash of the wrong one.
 */
export const themeBootstrapScript = `(function(){try{var k="${THEME_STORAGE_KEY}",v=localStorage.getItem(k);if(v!=="dark"&&v!=="light"){v=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=v}catch(e){document.documentElement.dataset.theme="dark"}})();`;
