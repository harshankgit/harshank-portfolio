"use client";

import {
  PRERENDER_MONTH,
  formatDateRange,
  formatDuration,
  tenureMonths,
} from "@/lib/duration";
import { useLiveValue } from "@/lib/useLiveValue";

/**
 * Live date range + tenure for one role, e.g. "Jul 2026 — Present · 5 mos".
 *
 * Takes plain "YYYY-MM" strings so it stays serializable across the
 * server/client boundary. An ongoing role's tenure recomputes against the real
 * current month on every visit, so "5 mos" becomes "6 mos" next month on its
 * own — no code change, no redeploy.
 */
export default function Tenure({
  start,
  end,
}: {
  start: string;
  end?: string | null;
}) {
  const compute = (asOf?: string) =>
    formatDuration(tenureMonths(start, end ?? asOf));

  const duration = useLiveValue(
    () => compute(),
    () => compute(PRERENDER_MONTH),
  );

  return (
    <span className="font-mono text-xs text-muted">
      {formatDateRange(start, end)}
      <span className="text-accent"> · {duration}</span>
    </span>
  );
}
