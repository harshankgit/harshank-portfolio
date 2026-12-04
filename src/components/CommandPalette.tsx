"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type SearchEntry, searchProfile } from "@/lib/searchIndex";
import { SearchIcon } from "./icons";

/**
 * ⌘K / Ctrl+K search over everything on the page — sections, roles, projects,
 * individual skills, education, impact metrics and contact actions.
 *
 * Uses a native <dialog> so focus trapping and Esc come from the platform.
 * State is only ever set from event handlers, never from an effect.
 */
export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchProfile(query), [query]);

  const open = useCallback(() => {
    const node = dialog.current;
    if (!node || node.open) return;
    node.showModal();
    document.body.style.overflow = "hidden";
    input.current?.focus();
  }, []);

  const close = useCallback(() => {
    dialog.current?.close();
  }, []);

  // Global shortcuts: ⌘K / Ctrl+K anywhere, or "/" when not already typing.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
        return;
      }
      if (event.key === "/" && !typing && !dialog.current?.open) {
        event.preventDefault();
        open();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const scrollActiveIntoView = useCallback((index: number) => {
    list.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({
      block: "nearest",
    });
  }, []);

  const go = useCallback(
    (entry: SearchEntry) => {
      close();

      if (entry.external) {
        window.open(entry.href, entry.href.startsWith("#") ? "_self" : "_blank", "noopener");
        return;
      }

      const target = document.querySelector(entry.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", entry.href);
      }
    },
    [close],
  );

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search this portfolio"
        className="inline-flex h-10 items-center gap-2 rounded-md border border-line bg-raised px-3 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
      >
        <SearchIcon />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[0.625rem] text-muted sm:inline">
          ⌘K
        </kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Search this portfolio"
        onClose={() => {
          document.body.style.overflow = "";
          setQuery("");
          setActive(0);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
        className="m-0 mx-auto mt-[8vh] w-[min(640px,94vw)] overflow-hidden rounded-xl border border-line bg-surface p-0 text-fg sm:mt-[12vh]"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        <div className="flex items-center gap-3 border-b border-line/70 px-4">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={input}
            type="search"
            value={query}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            placeholder="Search skills, projects, roles…"
            className="h-12 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                const next = results.length ? (active + 1) % results.length : 0;
                setActive(next);
                scrollActiveIntoView(next);
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                const next = results.length ? (active - 1 + results.length) % results.length : 0;
                setActive(next);
                scrollActiveIntoView(next);
              }
              if (event.key === "Enter" && results[active]) {
                event.preventDefault();
                go(results[active]);
              }
            }}
          />
          <kbd className="hidden shrink-0 rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[0.625rem] text-muted sm:inline">
            esc
          </kbd>
        </div>

        {results.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted">
            Nothing matches “{query}”.
          </p>
        ) : (
          <ul
            ref={list}
            id="search-results"
            role="listbox"
            aria-label="Search results"
            className="max-h-[60vh] overflow-y-auto py-2 sm:max-h-[52vh]"
          >
            {results.map((entry, index) => (
              <li key={entry.id} role="option" aria-selected={index === active} data-index={index}>
                <button
                  type="button"
                  tabIndex={-1}
                  onMouseMove={() => setActive(index)}
                  onClick={() => go(entry)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    index === active ? "bg-accent-soft/40" : ""
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{entry.title}</span>
                    <span className="block truncate text-xs text-muted">{entry.subtitle}</span>
                  </span>
                  <span className="shrink-0 rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[0.625rem] text-muted">
                    {entry.group}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="border-t border-line/70 px-4 py-2.5 font-mono text-[0.6875rem] text-muted">
          ↑↓ to move · ↵ to open · esc to close
        </p>
      </dialog>
    </>
  );
}
