"use client";

import { CAREER_START, profile } from "@/data/profile";
import { PRERENDER_MONTH, elapsedMonths, formatYearsDecimal } from "@/lib/duration";
import { useLiveValue } from "@/lib/useLiveValue";
import Reveal from "./Reveal";
import Section from "./Section";

/**
 * The summary copy stores a `{YEARS}` placeholder rather than a hardcoded
 * figure, so the prose ages correctly on its own.
 */
function years(asOf?: string) {
  return formatYearsDecimal(elapsedMonths(CAREER_START, asOf));
}

export default function About() {
  const label = useLiveValue(
    () => years(),
    () => years(PRERENDER_MONTH),
  );

  return (
    <Section id="about" index="01" title="About">
      <div className="max-w-3xl space-y-4">
        {profile.summary.map((paragraph, i) => (
          <Reveal key={paragraph} delay={i * 70}>
            <p className="text-base leading-relaxed text-muted">
              {paragraph.replace("{YEARS}", label)}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
