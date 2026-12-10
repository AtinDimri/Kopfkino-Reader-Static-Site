/**
 * Single source of truth for site copy, brand identity and developer details.
 * Changing a value here updates every page (home, privacy, deletion, contact).
 */

export const SITE = {
  name: "KopfKino",
  tagline: "A cinema inside your mind.",
  pullQuote: "Your next world is just a few pages away.",
  description:
    "More than a place to read. A space to understand, explore, and learn from every book.",
  seoDescription:
    "KopfKino is an Android EPUB and PDF reader with AI-assisted insights, contextual vocabulary learning and reading habit tracking. A cinema inside your mind.",
  /**
   * Absolute origin used for canonical links, Open Graph tags, robots.txt and
   * sitemap.xml. Set NEXT_PUBLIC_SITE_URL on the host (Vercel env var, or the
   * GitHub Pages workflow) — the fallback is only a placeholder.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kopfkino.vercel.app").replace(
    /\/$/,
    "",
  ),
  platform: "Android",
  packageName: "com.kopfkino.reader",
  privacyEffectiveDate: "11 December 2026",
  deletionEffectiveDate: "11 December 2026",
} as const;

/** Developer identity and the periods published on the deletion page. */
export const DEVELOPER = {
  supportEmail: "Kopfkino.review@gmail.com",
  name: "Atin Dimri",
  /** How long data may be retained after a verified deletion request. */
  retentionPeriod: "15 days",
  /** How long a verified deletion request takes to process. */
  processingPeriod: "15 days",
} as const;

/** The subject line users are asked to use for deletion requests. */
export const DELETION_SUBJECT = "KopfKino Account Deletion Request";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/privacy", label: "Privacy" },
  { href: "/delete-account", label: "Delete account" },
  { href: "/contact", label: "Contact" },
] as const;

export type Feature = {
  index: string;
  title: string;
  body: string;
};

export const FEATURES: Feature[] = [
  {
    index: "01",
    title: "Read Without Distractions",
    body: "A comfortable reading environment for EPUB and PDF books. Adjust fonts, sizes, line spacing, margins and alignment, and choose the reading theme that suits the hour.",
  },
  {
    index: "02",
    title: "Understand Beyond Words",
    body: "Explore idioms, expressions, literary techniques and deeper meanings with AI-assisted insights — and ask questions of the book in front of you.",
  },
  {
    index: "03",
    title: "Build Your Vocabulary",
    body: "Discover unfamiliar words and strengthen your vocabulary through contextual learning and spaced repetition, with quick tests when you want to check yourself.",
  },
  {
    index: "04",
    title: "Make Reading a Habit",
    body: "Set reading goals, track your reading time and progress, and understand your reading patterns through clear statistics.",
  },
  {
    index: "05",
    title: "Your Personal Reading Space",
    body: "Keep notes, highlights, bookmarks and learning records organised alongside the books they belong to.",
  },
  {
    index: "06",
    title: "Stay Connected Across Devices",
    body: "Use supported cloud synchronisation and backup features to keep your reading and learning continuous across devices.",
  },
];
