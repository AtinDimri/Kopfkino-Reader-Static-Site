import type { Metadata } from "next";
import Link from "next/link";
import MailLink from "@/components/MailLink";
import Ornament from "@/components/Ornament";
import { DELETION_SUBJECT, DEVELOPER, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach the ${SITE.name} team for support, privacy questions and account deletion requests.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${SITE.name}`,
    description: `How to reach the ${SITE.name} team.`,
    url: `${SITE.url}/contact`,
  },
};

const reasons = [
  {
    title: "Support & feedback",
    body: "Trouble importing a book, a feature that is not behaving, or an idea you would like to see in the app.",
  },
  {
    title: "Privacy questions",
    body: "Questions about what the app processes or how cloud synchronisation and backup work.",
    href: "/privacy",
    hrefLabel: "Read the Privacy Policy",
  },
  {
    title: "Account deletion",
    body: "Request deletion of your account and associated data. The deletion page lists exactly what to include.",
    href: "/delete-account",
    hrefLabel: "Account deletion instructions",
  },
];

export default function ContactPage() {
  return (
    <section className="px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ember">
          Contact
        </p>
        <h1 className="mt-5 text-[length:var(--text-title)] leading-tight text-balance">
          We read everything that arrives.
        </h1>
        <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
          {SITE.name} is an {SITE.platform} reading and learning application.
          Email is the fastest way to reach us — there is no contact form to
          fill in and no account required.
        </p>

        <div className="mt-10 rounded-lg border border-paper-edge bg-paper-deep/55 px-5 py-6 sm:px-7">
          <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
            Email
          </p>
          <p className="mt-3">
            <MailLink className="text-[1.15rem] text-ink underline decoration-ember/50 decoration-1 underline-offset-[6px] transition-colors hover:text-ember-deep" />
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Please write from the email address associated with your account and
            describe what you were doing when the problem appeared. For deletion
            requests, use the subject{" "}
            <span className="font-sans text-ink">
              &ldquo;{DELETION_SUBJECT}&rdquo;
            </span>
            .
          </p>
        </div>

        <Ornament className="mt-14 max-w-sm" />

        <h2 className="mt-14 text-[1.5rem]">What to write about</h2>
        <ul className="mt-8 divide-y divide-paper-edge border-y border-paper-edge">
          {reasons.map((reason) => (
            <li key={reason.title} className="py-6">
              <h3 className="text-[1.15rem]">{reason.title}</h3>
              <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">
                {reason.body}
              </p>
              {reason.href && (
                <Link
                  href={reason.href}
                  className="group mt-3 inline-flex items-center gap-2 text-sm text-ember-deep underline decoration-1 underline-offset-4 hover:text-ink"
                >
                  {reason.hrefLabel}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>

        <dl className="mt-12 grid gap-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Developer
            </dt>
            <dd className="mt-2 text-ink-soft">{DEVELOPER.name}</dd>
          </div>
          <div>
            <dt className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Android package
            </dt>
            <dd className="mt-2 font-mono text-[0.9rem] text-ink-soft">
              {SITE.packageName}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
