/**
 * SINGLE SOURCE OF TRUTH for all portfolio content.
 *
 * Every fact here mirrors the resume deliverable
 * ("Harshank Kanungo - Full Stack Developer.pdf"). Nothing is invented:
 * no fabricated metrics, no unverified employers, no stack a project
 * does not actually use. Update this file and the whole site follows.
 *
 * DATES ARE LIVE. Roles store a `start` / `end` month ("YYYY-MM") instead of a
 * hardcoded label, so every tenure and the total years-of-experience figure
 * recalculates itself as the calendar advances — no edits, no redeploy.
 */

/**
 * First month of professional experience, used for the total
 * years-of-experience figure. Oct 2023 renders "3.1" in Nov 2026 and rolls
 * over to "3.2" in Dec 2026, automatically.
 */
export const CAREER_START = "2023-10";

export const profile = {
  name: "Harshank Kanungo",
  role: "Full Stack Developer",
  stackLine: "MERN Stack — MongoDB · Express.js · React.js · Node.js",
  location: "Gurugram, Haryana, India",
  email: "harshankkanungo259@gmail.com",
  phones: ["+91 8109774968", "+91 8965992035"],
  linkedin: "https://www.linkedin.com/in/harshank-kanungo-a4b178251/",
  linkedinLabel: "linkedin.com/in/harshank-kanungo-a4b178251",
  github: "https://github.com/harshankgit",
  githubLabel: "github.com/harshankgit",
  resumePath: "/Harshank-Kanungo-Full-Stack-Developer.pdf",
  /** Profile photo shown in the hero (set to null to show the "HK" monogram). */
  photo: "/harshank-kanungo.jpg" as string | null,
  initials: "HK",
  tagline:
    "I build scalable, responsive web applications across the MERN stack — from multi-vendor e-commerce and real-time bidding systems to project management tools.",
  /** Shown in the hero badge and the contact section. */
  availability: {
    status: "Open to work",
    detail:
      "Actively looking for Full Stack / MERN developer roles and open to new opportunities.",
    learning:
      "Always learning new technologies — currently going deeper on Python, TypeScript, and AI-assisted engineering.",
  },
  /**
   * `{YEARS}` is substituted at render time with the live experience figure
   * (see src/lib/duration.ts), so the copy never goes stale.
   */
  summary: [
    "Full Stack Developer with {YEARS} years of experience building scalable, responsive, and high-performance web applications across the MERN stack (MongoDB, Express.js, React.js, Node.js).",
    "Proficient in React.js, Next.js, TypeScript, JavaScript (ES6+), Redux, and REST API integration, with hands-on delivery of multi-vendor e-commerce platforms, real-time bidding systems, and project management tools.",
    "Skilled in reusable component architecture, secure authentication, role-based access control, and rendering performance optimization. Served as a Project Team Lead mentoring interns, and work productively with AI-assisted development tools including Claude, Cursor, and GitHub Copilot.",
    "Currently engineering Python evaluation tooling and authoring terminal benchmarks for AI coding models at Ethara AI. I am always learning new tools and frameworks, and I am open to new Full Stack opportunities.",
  ],
} as const;

/**
 * Hero stat tiles. A function, not a constant, so the years figure is
 * recomputed on every render (including client-side after hydration).
 */
export function getStats(yearsLabel: string) {
  return [
    { value: `${yearsLabel}`, label: "Years Experience" },
    { value: "5", label: "Featured Projects" },
    { value: "8.76", label: "B.Tech CGPA / 10" },
  ];
}

export const skills = [
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Component-Based Architecture",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design & Integration",
      "Authentication & Authorization",
      "Role-Based Access Control (RBAC)",
    ],
  },
  { group: "Databases", items: ["MongoDB", "Supabase"] },
  {
    group: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python"],
  },
  {
    group: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "VS Code", "Antigravity", "npm"],
  },
  {
    group: "AI-Assisted Development",
    items: [
      "Claude",
      "ChatGPT",
      "GitHub Copilot",
      "Cursor",
      "Windsurf",
      "Augment",
      "Qwen",
    ],
  },
] as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "Ethara AI",
    location: "Gurugram, Haryana (Onsite)",
    start: "2026-07",
    end: null,
    current: true,
    bullets: [
      "Build and maintain Python-based evaluation tooling for AI coding-model benchmark workflows as a core contributor to the Anubis terminal benchmark project.",
      "Author terminal and command-line benchmark tasks delivered as complete packages of task instructions, grading rubrics, automated tests, and reference solutions.",
      "Develop automated verification tests in Python that validate model output against expected terminal behavior, including edge cases and failure paths.",
      "Evaluate responses from Claude and GPT-5.3 against authored benchmarks and run structured quality-check and peer-review passes to enforce clarity, determinism, and unambiguous grading criteria.",
    ],
  },
  {
    role: "Software Developer",
    company: "RainStreamWeb Technology",
    location: "Ahmedabad, Gujarat (Onsite)",
    start: "2025-09",
    end: "2026-07",
    current: false,
    bullets: [
      "Built responsive, interactive web applications in React.js, delivering a chat platform frontend with a reusable component library and a clean, modular code structure.",
      "Integrated REST APIs to manage message delivery and user data, and implemented centralized state management with Redux for consistent, predictable data flow.",
      "Improved application performance and scalability through optimized rendering and component reusability, focusing on smooth user experience and maintainable frontend architecture.",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "IndiaNic Infotech Limited",
    location: "Ahmedabad, Gujarat (Onsite)",
    start: "2024-04",
    end: "2025-08",
    current: false,
    bullets: [
      "Developed dynamic and responsive web applications in React.js with a strong emphasis on performance, scalability, and maintainability.",
      "Built reusable, modular components that improved code maintainability and streamlined feature development across the team.",
      "Integrated REST APIs to extend product functionality and managed application state with Redux to ensure smooth data flow across components.",
      "Served as Project Team Lead (PTL), mentoring 2 interns, assigning tasks, providing technical support, and ensuring successful and timely delivery of project objectives.",
    ],
  },
  {
    role: "Frontend Development Trainee",
    company: "BasketHunt Pvt Ltd",
    location: "Jharkhand (Remote)",
    start: "2023-09",
    end: "2024-03",
    current: false,
    bullets: [
      "Built responsive user interfaces using React.js, JavaScript, HTML5, and CSS3 as part of a structured frontend development training program.",
      "Gained practical experience in component-based architecture, REST API integration, and collaborative version control using Git and GitHub.",
    ],
  },
] as const;

export const projects = [
  {
    name: "Dboroll",
    subtitle: "Multi-Vendor E-Commerce & Live Auction Platform",
    meta: "UK Client Project",
    featured: true,
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Supabase",
      "JavaScript",
      "REST APIs",
    ],
    live: null,
    bullets: [
      "UK-based multi-vendor marketplace enabling multiple sellers and buyers to buy, sell, and auction products through a single unified platform.",
      "Product listing and catalog management, allowing sellers to create, edit, and maintain their own product inventory.",
      "Live auction bidding with highest-bid tracking and the full auction lifecycle: auction creation, bid placement, auction closing, and winner selection.",
      "Secure authentication, profile management, order management, and order tracking supporting the end-to-end purchasing workflow in a responsive, mobile-friendly interface.",
    ],
  },
  {
    name: "Auction Marketplace",
    subtitle: "Real-Time Bidding Platform",
    meta: "UK Client Project",
    featured: true,
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "REST APIs",
    ],
    live: null,
    bullets: [
      "Online auction marketplace where sellers list products for auction and buyers compete through live bidding.",
      "Live bid updates so participants can view the current highest bid and bid history without reloading the page.",
      "Auction lifecycle management covering listing creation, active bidding windows, auction closing, and automatic winner determination.",
      "Distinct seller and buyer functionality, with REST APIs and MongoDB for persistent storage of products, bid history, and final results.",
    ],
  },
  {
    name: "Ecosystem",
    subtitle: "Project & Employee Management System",
    meta: "IndiaNic Infotech — Company Product",
    featured: true,
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "REST APIs",
    ],
    live: null,
    bullets: [
      "Management system consolidating project tracking, employee records, and day-to-day delivery progress into a single application.",
      "Employee management with role-based access and task assignment, letting managers allocate work and maintain clear ownership across projects.",
      "Daily progress report module where employees log completed work and outstanding items for each working day.",
      "Project progress monitoring with completed and pending task tracking, giving stakeholders clear visibility into overall project status.",
    ],
  },
  {
    name: "Car Selling Showroom Management System",
    subtitle: "Role-Based Showroom & Vehicle Platform",
    meta: "Independent Project",
    featured: false,
    stack: ["Next.js", "React.js", "Node.js", "JavaScript", "CSS3", "Vercel"],
    live: "https://auto-dealer-beige.vercel.app",
    bullets: [
      "Role-based car selling platform with Buyer, Seller, and Super Admin modules for streamlined showroom and vehicle management.",
      "Buyer module: browse all showrooms and available cars, review vehicle details, and book cars directly through the platform.",
      "Seller module: full CRUD control over own showroom and car listings. Super Admin module: centralized administration across all users, showrooms, and cars.",
      "Role-based access control enforcing module-level permissions, deployed to Vercel for public access.",
    ],
  },
  {
    name: "Anubis",
    subtitle: "AI Task Generation & Terminal Benchmark Project",
    meta: "Ethara AI",
    featured: false,
    stack: ["Python", "Git", "Terminal / CLI", "Claude", "GPT-5.3"],
    live: null,
    bullets: [
      "Python-based task generation project producing terminal benchmark tasks used to evaluate and benchmark AI coding models.",
      "Each task delivered as a self-contained package: problem statement, grading rubric, automated test suite, and reference solution.",
      "Reusable Python test harnesses to assert expected terminal behavior and detect non-deterministic or ambiguous task definitions.",
      "Multi-stage quality checks on instruction clarity, rubric objectivity, and test coverage, then benchmarked Claude and GPT-5.3 against the authored suite. Scope covered benchmark task generation and model evaluation — not model training or fine-tuning.",
    ],
  },
] as const;

export const education = [
  {
    degree: "B.Tech, Computer Science",
    school: "Medicaps University, Indore, Madhya Pradesh",
    dates: "Aug 2020 — Jun 2024",
    detail: "CGPA: 8.76 / 10",
  },
  {
    degree: "Higher Secondary (Class XII)",
    school: "S.V.M Higher Secondary School, Khandwa",
    dates: "Apr 2019 — Mar 2020",
    detail: "Board of Intermediate Education, MP — 76.6%",
  },
  {
    degree: "Secondary (Class X)",
    school: "S.V.M Higher Secondary School, Khandwa",
    dates: "Apr 2017 — Mar 2018",
    detail: "Board of Secondary Education, MP — 81.40%",
  },
] as const;

export const certifications = [
  "Front-End Web Development using JavaScript and React.js — Bootcamp",
  "Instagram Clone using HTML & CSS — Bootcamp",
  "HTML/CSS Training — Open Weaver",
] as const;

/**
 * Measured performance on the Anubis terminal-benchmark project, taken from
 * the Ethara AI "Orion" leaderboard and profile dashboard.
 *
 * Every number below is read directly off that dashboard — nothing is rounded
 * up or embellished, so each claim holds up if an interviewer asks for proof.
 */
export const etharaImpact = {
  org: "Ethara AI",
  project: "Anubis · Terminal Benchmark",
  source: "Orion internal leaderboard · synced 27 Nov 2026",
  headline: "Ranked 4th of 22 contributors — and 2nd among all Taskers",
  blurb:
    "On a 22-person benchmark-authoring team, I finished the QC-passed stage with the highest point total of any task author on the stage-2 board, and zero flagged tasks. The three contributors above me are Quality Leads, who score on a separate review track.",
  metrics: [
    {
      value: "#4",
      label: "of 22 contributors",
      note: "2nd among Taskers; top 3 are Quality Leads on a separate scoring track",
    },
    {
      value: "62",
      label: "Leaderboard points",
      note: "Highest of any author on the stage-2 QC-passed board",
    },
    {
      value: "32",
      label: "Benchmark tasks authored",
      note: "Every task logged as sole author",
    },
    {
      value: "94%",
      label: "First-pass QC rate",
      note: "30 of 32 authored tasks cleared QC through to stage 2",
    },
    {
      value: "0",
      label: "Flags raised",
      note: "Zero tasks returned for rework across the whole project",
    },
    {
      value: "2.07",
      label: "Points per task",
      note: "Best ratio among the project's highest-volume authors",
    },
  ],
  highlights: [
    "Authored 32 terminal/CLI benchmark tasks end to end — instructions, grading rubric, automated Python test suite, and reference solution in a single reviewable package.",
    "Maintained a clean 0-flag record while peers accumulated rework, by writing deterministic tests and unambiguous grading criteria up front.",
    "Benchmarked Claude and GPT-5.3 against the authored suite and ran structured QC and peer-review passes on other authors' tasks.",
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#impact", label: "Impact" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;


/**
 * Redacted screenshots of the Ethara AI internal dashboard, shown behind a
 * button in the Impact section rather than inline.
 *
 * Every colleague name and every work email address in these images has been
 * irreversibly mosaicked, and internal task IDs and other project names are
 * masked too. What stays legible is the platform chrome, the sync timestamp,
 * the stage counts and Harshank's own figures — enough to verify the numbers
 * without publishing anyone else's data.
 */
export const etharaProof = [
  {
    src: "/proof/ethara-leaderboard.png",
    width: 898,
    height: 882,
    title: "Anubis project leaderboard",
    caption:
      "Rank 4 of 22 contributors with 62 points. The three names above are Quality Leads, who score on a separate review track — among Taskers this is 2nd place.",
  },
  {
    src: "/proof/ethara-contributors.png",
    width: 1600,
    height: 737,
    title: "Stage 2 — QC passed contributors",
    caption:
      "Of the 18 people whose work reached Stage 2, this row holds the highest point total in the list: 62 points across 30 QC-passed tasks, with no flags.",
  },
  {
    src: "/proof/ethara-profile.png",
    width: 1600,
    height: 742,
    title: "Contributor profile and activity log",
    caption:
      "32 tasks authored, 62 points, 0 flags. Each activity entry is marked 'Sole author · reached stage 2', so every point came from independently authored work.",
  },
] as const;

/**
 * Project artwork. The showroom entry is a real screenshot of the deployed
 * site; the client projects are under NDA and are not public, so those cards
 * render a generated cover from the project's own initials and stack instead
 * of a mocked-up interface.
 */
export const projectMedia: Record<string, { src: string; width: number; height: number; alt: string }> = {
  "Car Selling Showroom Management System": {
    src: "/projects/car-showroom.png",
    width: 2880,
    height: 1800,
    alt: "AutoDealer home page: 'Find Your Perfect Car' hero with live platform counters for users, showrooms and visits.",
  },
};

/** Tech chips offered as project filters, in display order. */
export const projectFilters = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redux",
  "Python",
] as const;