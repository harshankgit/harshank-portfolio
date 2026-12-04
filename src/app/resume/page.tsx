import type { Metadata } from "next";
import {
  CAREER_START,
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/data/profile";
import {
  PRERENDER_MONTH,
  elapsedMonths,
  formatDateRange,
  formatDuration,
  formatYearsDecimal,
  tenureMonths,
} from "@/lib/duration";
import { PrintButton } from "./PrintButton";
import "./resume.css";

export const metadata: Metadata = {
  title: "Resume",
  description: `${profile.name} — printable one-page resume. Save as PDF via your browser's print dialog.`,
  robots: { index: false, follow: false },
};

const totalMonths = elapsedMonths(CAREER_START, PRERENDER_MONTH);
const yearsLabel = formatYearsDecimal(totalMonths);

export default function ResumePage() {
  const summaryText = profile.summary
    .map((line) => line.replace("{YEARS}", yearsLabel))
    .join(" ");

  return (
    <main className="resume-root">
      <div className="resume-toolbar no-print">
        <a href="/" className="resume-back" aria-label="Back to portfolio">
          ← Back to portfolio
        </a>
        <PrintButton />
      </div>

      <article className="resume-page" aria-label="Resume">
        <header className="resume-header">
          <h1 className="resume-name">{profile.name}</h1>
          <p className="resume-role">{profile.role}</p>
          <p className="resume-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span className="sep">·</span>
            <a href={`tel:${profile.phones[0].replace(/\s/g, "")}`}>
              {profile.phones[0]}
            </a>
            <span className="sep">·</span>
            <span>{profile.location}</span>
          </p>
          <p className="resume-contact">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {profile.linkedinLabel}
            </a>
            <span className="sep">·</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {profile.githubLabel}
            </a>
          </p>
        </header>

        <section className="resume-section">
          <h2>Summary</h2>
          <p className="resume-summary">{summaryText}</p>
        </section>

        <section className="resume-section">
          <h2>Skills</h2>
          <dl className="resume-skills">
            {skills.map((group) => (
              <div key={group.group} className="resume-skill-row">
                <dt>{group.group}</dt>
                <dd>{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-section">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={`${job.company}-${job.start}`} className="resume-job">
              <header className="resume-job-head">
                <div>
                  <h3>
                    {job.role} <span className="resume-at">· {job.company}</span>
                  </h3>
                  <p className="resume-job-loc">{job.location}</p>
                </div>
                <p className="resume-job-dates">
                  {formatDateRange(job.start, job.end ?? PRERENDER_MONTH)}
                  <span className="resume-tenure">
                    {" "}
                    ({formatDuration(tenureMonths(job.start, job.end ?? PRERENDER_MONTH))})
                  </span>
                </p>
              </header>
              <ul className="resume-bullets">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <h2>Selected Projects</h2>
          {projects.map((p) => (
            <article key={p.name} className="resume-project">
              <header className="resume-project-head">
                <h3>
                  {p.name} <span className="resume-at">· {p.subtitle}</span>
                </h3>
                <p className="resume-project-meta">
                  {p.meta}
                  {p.live ? (
                    <>
                      {" · "}
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        {p.live.replace(/^https?:\/\//, "")}
                      </a>
                    </>
                  ) : null}
                </p>
              </header>
              <p className="resume-project-stack">{p.stack.join(" · ")}</p>
              <ul className="resume-bullets">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <h2>Education</h2>
          {education.map((ed) => (
            <div key={ed.degree} className="resume-education">
              <div className="resume-education-head">
                <h3>{ed.degree}</h3>
                <p className="resume-job-dates">{ed.dates}</p>
              </div>
              <p className="resume-job-loc">{ed.school}</p>
              <p className="resume-education-detail">{ed.detail}</p>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2>Certifications</h2>
          <ul className="resume-certs">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
