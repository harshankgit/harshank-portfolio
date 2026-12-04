import { etharaImpact } from "@/data/profile";
import Counter from "./Counter";
import ProofModal from "./ProofModal";
import Reveal from "./Reveal";
import Section from "./Section";
import { TrophyIcon } from "./icons";

/**
 * Measured performance at Ethara AI.
 *
 * The figures are rendered as native stat cards rather than pasted dashboard
 * screenshots, because the source screens contain colleagues' names and work
 * email addresses. The screenshots are still available behind the button at
 * the bottom of the card, with everyone else's data mosaicked out.
 */
export default function Impact() {
  return (
    <Section id="impact" index="04" title="Measured Impact">
      <Reveal>
        <div className="rounded-lg border border-line bg-raised/50 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-soft bg-accent-soft/40 px-3 py-1 font-mono text-xs text-accent">
              <TrophyIcon />
              {etharaImpact.org}
            </span>
            <span className="font-mono text-xs text-muted">{etharaImpact.project}</span>
          </div>

          <h3 className="mt-5 text-xl font-semibold text-fg sm:text-2xl">
            {etharaImpact.headline}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {etharaImpact.blurb}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {etharaImpact.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-md border border-line bg-ink/40 p-3 sm:p-4"
              >
                <dd className="text-xl font-semibold text-accent sm:text-2xl lg:text-3xl">
                  <Counter value={metric.value} />
                </dd>
                <dt className="mt-1 text-sm font-medium text-fg">{metric.label}</dt>
                <p className="mt-1.5 text-xs leading-snug text-muted">{metric.note}</p>
              </div>
            ))}
          </dl>

          <ul className="mt-8 space-y-2.5 border-t border-line/70 pt-6">
            {etharaImpact.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4375rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <p className="mt-6 font-mono text-xs text-muted/80">
            Source: {etharaImpact.source}
          </p>

          <ProofModal />
        </div>
      </Reveal>
    </Section>
  );
}
