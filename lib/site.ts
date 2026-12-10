/**
 * Single source of truth for site copy, identity and the values that still
 * need developer confirmation. Fill in `PLACEHOLDERS` below and the whole
 * site (home, privacy, deletion, contact) updates.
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

/**
 * ⚠️ UNCONFIRMED VALUES — replace each string before submitting to Google Play.
 * These are rendered on the live site with a visible "needs confirmation" style
 * so they cannot be shipped unnoticed.
 */
export const PLACEHOLDERS = {
  supportEmail: "[OFFICIAL SUPPORT EMAIL]",
  developerName: "[DEVELOPER NAME]",
  retentionPeriod: "[INSERT VERIFIED RETENTION PERIOD]",
  processingPeriod: "[INSERT REALISTIC AND IMPLEMENTED PROCESSING PERIOD]",
} as const;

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
