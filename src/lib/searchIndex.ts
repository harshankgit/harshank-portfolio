import {
  certifications,
  education,
  etharaImpact,
  experience,
  navLinks,
  profile,
  projects,
  skills,
} from "@/data/profile";

export type SearchEntry = {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  href: string;
  /** Extra terms that should match but are not worth displaying. */
  keywords: string;
  external?: boolean;
};

/**
 * Flattened, searchable view of the whole profile.
 *
 * Built once at module scope from the same single source of truth the page
 * renders, so the palette can never drift out of sync with the content.
 */
export const searchIndex: SearchEntry[] = [
  ...navLinks.map((link) => ({
    id: `section:${link.href}`,
    title: link.label,
    subtitle: "Jump to section",
    group: "Sections",
    href: link.href,
    keywords: "section navigate",
  })),

  ...experience.map((job) => ({
    id: `role:${job.company}`,
    title: `${job.role} — ${job.company}`,
    subtitle: job.current ? `${job.location} · current role` : job.location,
    group: "Experience",
    href: "#experience",
    keywords: `${job.bullets.join(" ")} ${job.start} ${job.end ?? "present"}`,
  })),

  ...projects.map((project) => ({
    id: `project:${project.name}`,
    title: project.name,
    subtitle: project.subtitle,
    group: "Projects",
    href: project.live ?? "#projects",
    external: Boolean(project.live),
    keywords: `${project.meta} ${project.stack.join(" ")} ${project.bullets.join(" ")}`,
  })),

  ...skills.flatMap((skillGroup) =>
    skillGroup.items.map((item) => ({
      id: `skill:${skillGroup.group}:${item}`,
      title: item,
      subtitle: skillGroup.group,
      group: "Skills",
      href: "#skills",
      keywords: `${skillGroup.group} technology stack`,
    })),
  ),

  ...education.map((entry) => ({
    id: `education:${entry.degree}`,
    title: entry.degree,
    subtitle: `${entry.school} · ${entry.detail}`,
    group: "Education",
    href: "#education",
    keywords: entry.dates,
  })),

  ...certifications.map((certification) => ({
    id: `certification:${certification}`,
    title: certification,
    subtitle: "Certification",
    group: "Education",
    href: "#education",
    keywords: "course bootcamp training",
  })),

  ...etharaImpact.metrics.map((metric) => ({
    id: `metric:${metric.label}`,
    title: `${metric.value} — ${metric.label}`,
    subtitle: metric.note,
    group: "Impact",
    href: "#impact",
    keywords: `${etharaImpact.org} ${etharaImpact.project} leaderboard rank points`,
  })),

  {
    id: "action:resume",
    title: "Download resume (PDF)",
    subtitle: "Full one-page resume",
    group: "Actions",
    href: profile.resumePath,
    external: true,
    keywords: "cv pdf download",
  },
  {
    id: "action:email",
    title: profile.email,
    subtitle: "Send an email",
    group: "Actions",
    href: `mailto:${profile.email}`,
    external: true,
    keywords: "contact mail reach hire",
  },
  {
    id: "action:phone",
    title: profile.phones[0],
    subtitle: "Call",
    group: "Actions",
    href: `tel:${profile.phones[0].replace(/\s/g, "")}`,
    external: true,
    keywords: "contact phone mobile call",
  },
  {
    id: "action:linkedin",
    title: profile.linkedinLabel,
    subtitle: "LinkedIn profile",
    group: "Actions",
    href: profile.linkedin,
    external: true,
    keywords: "social network connect",
  },
  {
    id: "action:github",
    title: profile.githubLabel,
    subtitle: "GitHub profile",
    group: "Actions",
    href: profile.github,
    external: true,
    keywords: "code repositories source",
  },
];

/**
 * Ranks entries against a query: title prefix beats a word start, which beats
 * any substring, which beats a keyword-only hit. Returns null for no match.
 */
function score(entry: SearchEntry, query: string): number | null {
  const title = entry.title.toLowerCase();
  const subtitle = entry.subtitle.toLowerCase();

  if (title.startsWith(query)) return 0;
  if (new RegExp(`\\b${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(title)) return 1;
  if (title.includes(query)) return 2;
  if (subtitle.includes(query)) return 3;
  if (entry.keywords.toLowerCase().includes(query)) return 4;
  return null;
}

export function searchProfile(rawQuery: string, limit = 24): SearchEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return searchIndex.filter((entry) => entry.group === "Sections" || entry.group === "Actions");
  }

  return searchIndex
    .map((entry) => ({ entry, rank: score(entry, query) }))
    .filter((hit): hit is { entry: SearchEntry; rank: number } => hit.rank !== null)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((hit) => hit.entry);
}
