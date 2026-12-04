"use client";

import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/data/profile";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import { ExternalLinkIcon } from "./icons";

const ALL = "All";

/** Only offer a chip if something actually matches it. Static, so it is
 * computed once at module scope rather than per render. */
const FILTERS = projectFilters.filter((tech) =>
  projects.some((project) => (project.stack as readonly string[]).includes(tech)),
);

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<string>(ALL);

  const shown = useMemo(
    () =>
      filter === ALL
        ? projects
        : projects.filter((project) => (project.stack as readonly string[]).includes(filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by technology">
        {[ALL, ...FILTERS].map((tech) => {
          const active = filter === tech;
          const count =
            tech === ALL
              ? projects.length
              : projects.filter((project) => (project.stack as readonly string[]).includes(tech))
                  .length;

          return (
            <button
              key={tech}
              type="button"
              onClick={() => setFilter(tech)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-accent bg-accent-soft/40 text-accent"
                  : "border-line bg-raised text-muted hover:border-accent-soft hover:text-fg"
              }`}
            >
              {tech}
              <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-xs text-muted">
        Showing {shown.length} of {projects.length} projects
        {filter !== ALL && ` built with ${filter}`}.
      </p>

      <div className="mt-6 space-y-5">
        {shown.map((project, i) => (
          <Reveal key={project.name} delay={i * 50}>
            <article className="rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent-soft sm:p-5 lg:p-6">
              <ProjectCover
                name={project.name}
                stack={project.stack}
                index={projects.indexOf(project)}
              />

              <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg font-semibold text-fg sm:text-xl break-words">{project.name}</h3>
                  <p className="mt-0.5 text-sm text-accent">{project.subtitle}</p>
                </div>
                <span className="rounded border border-line bg-raised px-2 py-1 font-mono text-[0.6875rem] text-muted">
                  {project.meta}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-[0.4375rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
                {project.stack.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setFilter(tech)}
                    disabled={!FILTERS.includes(tech as (typeof projectFilters)[number])}
                    className="rounded border border-line bg-raised px-2 py-0.5 font-mono text-xs text-muted transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:cursor-default"
                  >
                    {tech}
                  </button>
                ))}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-accent-soft bg-accent-soft/20 px-3 py-1.5 text-sm font-medium text-accent hover:bg-accent-soft/40 sm:ml-auto sm:w-auto sm:border-transparent sm:bg-transparent sm:px-0 sm:py-1 sm:hover:bg-transparent sm:hover:underline"
                  >
                    Live Demo
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
