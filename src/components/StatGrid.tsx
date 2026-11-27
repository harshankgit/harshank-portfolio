"use client";

import { CAREER_START, getStats } from "@/data/profile";
import { PRERENDER_MONTH, elapsedMonths, formatYearsDecimal } from "@/lib/duration";
import { useLiveValue } from "@/lib/useLiveValue";
import Counter from "./Counter";

/**
 * Hero stat tiles with a self-updating "Years Experience" figure.
 *
 * The number climbs on its own as the calendar advances — 3.1 this month,
 * 3.2 the next — because it is derived from CAREER_START rather than typed in.
 */
function yearsLabel(asOf?: string) {
  return formatYearsDecimal(elapsedMonths(CAREER_START, asOf));
}

export default function StatGrid() {
  const label = useLiveValue(
    () => yearsLabel(),
    () => yearsLabel(PRERENDER_MONTH),
  );

  return (
    <dl className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-line/70 pt-8 sm:gap-6 lg:mx-0">
      {getStats(label).map((stat) => (
        <div key={stat.label}>
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <Counter
              value={stat.value}
              className="block text-2xl font-semibold text-fg sm:text-3xl"
            />
            <span className="mt-1 block text-xs leading-snug text-muted sm:text-sm">
              {stat.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
