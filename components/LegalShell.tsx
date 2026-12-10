import type { ReactNode } from "react";
import Ornament from "@/components/Ornament";

export type TocEntry = { id: string; label: string };

export default function LegalShell({
  eyebrow,
  title,
  intro,
  effectiveDate,
  toc,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  effectiveDate: string;
  toc: TocEntry[];
  children: ReactNode;
}) {
  return (
    <article className="px-5 pb-8 pt-14 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        {/* Masthead */}
        <header className="mx-auto max-w-2xl lg:mx-0 lg:max-w-3xl">
          <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ember">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-[length:var(--text-title)] leading-tight text-balance">
            {title}
          </h1>
          <p className="mt-5 font-sans text-sm text-ink-faint">
            Effective date: <time>{effectiveDate}</time>
          </p>
          <div className="mt-8 text-[1.05rem] leading-relaxed text-ink-soft">{intro}</div>
          <Ornament className="mt-10 max-w-sm" />
        </header>

        <div className="mt-14 gap-14 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-start">
          {/* Body */}
          <div className="prose-legal mx-auto max-w-2xl lg:mx-0 lg:max-w-none lg:order-1">
            {children}
          </div>

          {/* Contents — sticky on large screens, collapsed above the body on small */}
          <nav
            aria-label="On this page"
            className="mx-auto mt-14 max-w-2xl lg:sticky lg:top-24 lg:order-2 lg:mt-0 lg:max-w-none"
          >
            <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              On this page
            </p>
            <ol className="mt-4 space-y-2.5 border-l border-paper-edge pl-4 text-sm">
              {toc.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={`#${entry.id}`}
                    className="text-ink-soft transition-colors hover:text-ember-deep"
                  >
                    {entry.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </article>
  );
}
