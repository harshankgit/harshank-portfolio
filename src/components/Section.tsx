import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Shared section shell: top hairline, consistent vertical rhythm,
 * centered max-width container, and a monospace index beside the title.
 */
export default function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line/70 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            <span className="font-mono text-sm font-normal text-accent">{index}</span>
            {title}
          </h2>
        </Reveal>
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}
