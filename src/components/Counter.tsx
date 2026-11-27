"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Final display string, e.g. "62", "3.1", "94%", "#4", "2.07". */
  value: string;
  className?: string;
};

/** Splits "#4" or "94%" into prefix / number / suffix. */
const PATTERN = /^(\D*?)(\d+(?:\.\d+)?)(\D*)$/;

const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts a number up the first time it scrolls into view.
 *
 * The final value is rendered as the element's children, so the
 * prerendered HTML and any JS-disabled visitor already see the real
 * figure; the animation only mutates textContent afterwards.
 */
export default function Counter({ value, className }: Props) {
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = node.current;
    if (!el) return;

    const match = PATTERN.exec(value);
    if (!match) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;

    let frame = 0;
    let start = 0;
    const duration = 900;

    const tick = (now: number) => {
      start ||= now;
      const progress = Math.min(1, (now - start) / duration);
      const current = (target * easeOut(progress)).toFixed(decimals);

      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={node} className={className}>
      {value}
    </span>
  );
}
