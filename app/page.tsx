import Link from "next/link";
import Ornament from "@/components/Ornament";
import { FEATURES, SITE } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.name,
  alternateName: `${SITE.name} Reader`,
  applicationCategory: "BookApplication",
  operatingSystem: "Android",
  description: SITE.seoDescription,
  url: SITE.url,
  inLanguage: "en",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, developer-authored JSON-LD — no user input is interpolated.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ───────────────── Hero: a book's title page ───────────────── */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rise">
            <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ink-faint">
              {SITE.platform} &middot; EPUB &amp; PDF
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "80ms" }}>
            <h1 className="mt-7 font-serif leading-[0.95]">
              <span className="block text-[length:var(--text-display)] font-semibold tracking-[-0.03em] text-ink">
                {SITE.name}
              </span>
              <span className="mt-5 block text-balance text-[1.35rem] font-normal italic leading-snug text-ember-deep sm:text-[1.7rem]">
                {SITE.tagline}
              </span>
            </h1>
          </div>

          <div className="rise" style={{ animationDelay: "150ms" }}>
            <Ornament className="mx-auto mt-10 max-w-xs" />
          </div>

          <div className="rise" style={{ animationDelay: "200ms" }}>
            <blockquote className="mt-10 font-serif text-xl leading-relaxed text-ink sm:text-2xl">
              &ldquo;{SITE.pullQuote}&rdquo;
            </blockquote>
          </div>

          <div className="rise" style={{ animationDelay: "260ms" }}>
            <p className="mx-auto mt-7 max-w-xl text-pretty text-[1.05rem] leading-relaxed text-ink-soft">
              {SITE.description}
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "320ms" }}>
            <div className="mt-11 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="#features"
                className="rounded-full bg-ink px-7 py-3.5 text-center text-sm font-medium text-paper transition-colors duration-300 hover:bg-ember-deep"
              >
                Explore the experience
              </Link>
              <Link
                href="/privacy"
                className="rounded-full border border-ink/15 px-7 py-3.5 text-center text-sm font-medium text-ink transition-colors duration-300 hover:border-ember/50 hover:bg-paper-deep"
              >
                Privacy &amp; Security
              </Link>
            </div>
          </div>
        </div>

        {/* Stacked page edges — a quiet visual reference to an open book. */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-20 max-w-4xl sm:mt-24"
        >
          <svg viewBox="0 0 800 120" className="w-full" fill="none">
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M${60 + i * 14} ${104 - i * 20} C 240 ${74 - i * 20}, 560 ${74 - i * 20}, ${740 - i * 14} ${104 - i * 20}`}
                stroke="#e6dac7"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity={1 - i * 0.2}
              />
            ))}
            <path
              d="M400 104 L400 24"
              stroke="#ae5b21"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.35"
            />
          </svg>
        </div>
      </section>

      {/* ───────────────── Quiet capability row ───────────────── */}
      <section className="border-y border-paper-edge bg-paper-deep/40 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center font-sans text-[0.78rem] uppercase tracking-[0.18em] text-ink-faint">
          <span>Distraction-free reading</span>
          <span aria-hidden="true" className="text-ember/50">
            &bull;
          </span>
          <span>AI-assisted insight</span>
          <span aria-hidden="true" className="text-ember/50">
            &bull;
          </span>
          <span>Vocabulary &amp; habits</span>
          <span aria-hidden="true" className="text-ember/50">
            &bull;
          </span>
          <span>Cloud continuity</span>
        </div>
      </section>

      {/* ───────────────── Features ───────────────── */}
      <section id="features" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="rise-scroll max-w-2xl">
            <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ember">
              The experience
            </p>
            <h2 className="mt-5 text-[length:var(--text-title)] leading-tight text-balance">
              Everything a reader needs, and the quiet help of a good teacher.
            </h2>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-soft">
              {SITE.name} keeps the page at the centre. The tools stay out of the
              way until you reach for them.
            </p>
          </div>

          <ul className="mt-16 grid gap-px border-t border-paper-edge sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li
                key={feature.index}
                className="rise-scroll group relative border-b border-paper-edge px-1 py-10 sm:px-7 sm:even:border-l"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs tabular-nums text-ember/80"
                  >
                    {feature.index}
                  </span>
                  <h3 className="text-[1.3rem] leading-snug">{feature.title}</h3>
                </div>
                <p className="mt-4 pl-0 text-[0.98rem] leading-relaxed text-ink-soft sm:pl-10">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────── Privacy & data ───────────────── */}
      <section className="border-t border-paper-edge bg-paper-deep/50 px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="rise-scroll">
              <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ember">
                Your data
              </p>
              <h2 className="mt-5 text-[length:var(--text-title)] leading-tight text-balance">
                Reading is private. We treat it that way.
              </h2>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
                Cloud synchronisation, book backup and AI-assisted features are
                yours to switch on. Our Privacy Policy sets out exactly what
                {" "}{SITE.name} processes, and you can request deletion of your
                account and associated data at any time.
              </p>
            </div>

            <div className="rise-scroll w-full">
              <div className="divide-y divide-paper-edge border-y border-paper-edge">
                <Link
                  href="/privacy"
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-ember-deep"
                >
                  <span>
                    <span className="block font-serif text-[1.2rem] text-ink group-hover:text-ember-deep">
                      Privacy Policy
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">
                      What we process, why, and who it is shared with.
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-ink-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ember-deep"
                  >
                    &rarr;
                  </span>
                </Link>
                <Link
                  href="/delete-account"
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-ember-deep"
                >
                  <span>
                    <span className="block font-serif text-[1.2rem] text-ink group-hover:text-ember-deep">
                      Account &amp; Data Deletion
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">
                      How to request deletion and what is removed.
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-ink-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ember-deep"
                  >
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Availability ───────────────── */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="rise-scroll mx-auto max-w-2xl text-center">
          <Ornament className="mx-auto max-w-[10rem]" />
          <h2 className="mt-10 text-[length:var(--text-title)] leading-tight text-balance">
            Your next world is a few pages away.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[1.05rem] leading-relaxed text-ink-soft">
            {SITE.name} is an {SITE.platform} application. The Google Play
            listing link will be published here once the app is live on the
            store.
          </p>
          <p className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-dashed border-ember/50 bg-ember-wash/60 px-5 py-2.5 text-sm text-ember-deep">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember" />
            Google Play listing — coming soon
          </p>
          <p className="mt-8 text-sm text-ink-faint">
            Questions in the meantime?{" "}
            <Link
              href="/contact"
              className="text-ember-deep underline decoration-1 underline-offset-4 hover:text-ink"
            >
              Get in touch
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
