"use client";

import { useEffect, useRef } from "react";

/**
 * Reading-progress bar pinned under the nav.
 *
 * The width is written straight to the DOM node inside a rAF-throttled
 * scroll handler — no React state — so scrolling never triggers a render.
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const node = bar.current;
      if (!node) return;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      const clamped = Math.min(1, Math.max(0, ratio));

      node.style.transform = `scaleX(${clamped})`;
      node.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"
    >
      <div
        ref={bar}
        className="h-full w-full origin-left scale-x-0 bg-accent"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
