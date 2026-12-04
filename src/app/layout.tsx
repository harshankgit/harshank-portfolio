import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CAREER_START, profile } from "@/data/profile";
import { PRERENDER_MONTH, elapsedMonths } from "@/lib/duration";
import { SITE_URL } from "@/lib/site";
import { themeBootstrapScript } from "@/lib/useTheme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Canonical origin lives in one place; see src/lib/site.ts to change it.

/**
 * Whole years of experience, floored, derived from CAREER_START rather than
 * typed in — so the description cannot quietly go stale. PRERENDER_MONTH is
 * used instead of the live clock because metadata is generated at build time
 * and must stay deterministic.
 */
const years = Math.floor(elapsedMonths(CAREER_START, PRERENDER_MONTH) / 12);

const description =
  `Harshank Kanungo — Full Stack Developer with ${years}+ years of experience building scalable web applications with the MERN stack: MongoDB, Express.js, React.js, Node.js, Next.js, TypeScript and REST APIs.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role} (MERN Stack)`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Harshank Kanungo",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Node.js Developer",
    "Express.js",
    "MongoDB",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "REST API",
    "Frontend Developer",
    "Gurugram",
    "India",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — ${profile.role} (MERN Stack)`,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

/**
 * Viewport meta tag — Next.js auto-sets one, but we export this explicitly so
 * `width=device-width, initial-scale=1` is guaranteed on every route, phones
 * can pinch-zoom for accessibility, and the browser chrome tints to our ink
 * color on dark mode (and page bg on light mode).
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
  colorScheme: "dark light",
};

/** Structured data so search engines read the profile as a Person entity. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phones[0],
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: [
    "MERN Stack",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "REST APIs",
    "Python",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Medicaps University, Indore",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The inline script below sets data-theme before React hydrates.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          // Applies the stored or system colour theme before first paint, so
          // there is no flash of the wrong theme. Static string, no user input.
          dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <script
          type="application/ld+json"
          // Static, build-time constant — no user input is interpolated here.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
