import type { Metadata } from "next";
import Link from "next/link";
import Callout from "@/components/Callout";
import LegalShell, { type TocEntry } from "@/components/LegalShell";
import Placeholder from "@/components/Placeholder";
import { PLACEHOLDERS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Account and Data Deletion",
  description: `How to request deletion of your ${SITE.name} account and associated data, what is deleted, what may be retained, and how long processing takes.`,
  alternates: { canonical: "/delete-account" },
  openGraph: {
    title: `Account and Data Deletion — ${SITE.name}`,
    description: `Request deletion of your ${SITE.name} account and associated data.`,
    url: `${SITE.url}/delete-account`,
  },
  robots: { index: true, follow: true },
};

const toc: TocEntry[] = [
  { id: "how-to-request", label: "How to request deletion" },
  { id: "data-deleted", label: "What will be deleted" },
  { id: "data-retained", label: "What may be retained" },
  { id: "locally-stored-books", label: "Locally stored books" },
  { id: "processing-time", label: "Processing time" },
  { id: "contact", label: "Contact" },
];

const steps = [
  <>
    Send an email to <Placeholder>{PLACEHOLDERS.supportEmail}</Placeholder>.
  </>,
  <>
    Use the subject:{" "}
    <strong className="font-sans text-[0.95em] text-ink">
      KopfKino Account Deletion Request
    </strong>
    .
  </>,
  <>
    Send the request from the email address associated with your {SITE.name}{" "}
    account.
  </>,
  <>Include your registered account email address.</>,
  <>We may contact you to verify account ownership.</>,
];

export default function DeleteAccountPage() {
  return (
    <LegalShell
      eyebrow="Account & data"
      title={`${SITE.name} — Account and Data Deletion`}
      effectiveDate={SITE.deletionEffectiveDate}
      toc={toc}
      intro={
        <>
          <p>
            {SITE.name} respects your right to request deletion of your account
            and associated personal data.
          </p>
          <p className="mt-4">
            If you no longer wish to use {SITE.name}, you can request account
            deletion by following the instructions below. Deletion requests are
            handled for the app <strong className="text-ink">{SITE.name}</strong>{" "}
            (Android package{" "}
            <span className="font-mono text-[0.9em]">{SITE.packageName}</span>).
          </p>
        </>
      }
    >
      <h2 id="how-to-request">How to Request Account Deletion</h2>

      {/* Prominent, self-contained request panel — the primary purpose of this page. */}
      <div className="not-prose rounded-lg border border-ember/40 bg-ember-wash/45 px-5 py-6 sm:px-7 sm:py-7">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ember-deep">
          Request deletion in five steps
        </p>
        <ol className="mt-5 space-y-4">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ember/50 font-mono text-[0.7rem] tabular-nums text-ember-deep"
              >
                {i + 1}
              </span>
              <span className="text-[0.97rem] leading-relaxed text-ink-soft">
                {step}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-t border-ember/25 pt-4 text-[0.92rem] text-ink-soft">
          You do not need to provide your password. Never include your password
          in a deletion request.
        </p>
      </div>

      <h2 id="data-deleted">What Data Will Be Deleted?</h2>
      <p>
        After the request is verified and processed, the following
        account-associated information will be deleted or arranged for deletion,
        where applicable:
      </p>
      <ul>
        <li>Account information and authentication-related records.</li>
        <li>Cloud-synchronised reading progress and reading records.</li>
        <li>
          Cloud-stored notes, bookmarks, highlights, and vocabulary records.
        </li>
        <li>
          Book backup files and associated metadata stored through the backup
          functionality.
        </li>
        <li>
          Other personal information associated with the account, unless
          retention is legally required.
        </li>
      </ul>

      <h2 id="data-retained">What Data May Be Retained?</h2>
      <p>
        Certain information may need to be retained where required by applicable
        law, for security purposes, or to resolve outstanding disputes.
      </p>
      <p>
        Temporary copies held in service-provider backup systems may remain
        until their backup retention cycles expire.
      </p>
      <p>
        <strong>Retention period:</strong>{" "}
        <Placeholder>{PLACEHOLDERS.retentionPeriod}</Placeholder>
      </p>

      <h2 id="locally-stored-books">Locally Stored Books</h2>
      <p>
        Deleting a {SITE.name} account does not necessarily delete files stored
        locally on your device or independently stored in your personal Google
        Drive.
      </p>
      <p>You may need to remove those files separately.</p>

      <h2 id="processing-time">Processing Time</h2>
      <p>
        Verified account deletion requests will be processed within{" "}
        <Placeholder>{PLACEHOLDERS.processingPeriod}</Placeholder>.
      </p>
      <p>If additional verification is required, you will be contacted.</p>

      <Callout title="Developer verification required" tone="ember">
        The retention period and processing time above must be replaced with
        values the deletion process can actually meet before this page is
        submitted with the Google Play listing. Do not state a period that is
        not implemented.
      </Callout>

      <h2 id="contact">Contact</h2>
      <ul>
        <li>
          <strong>App:</strong> {SITE.name}
        </li>
        <li>
          <strong>Email:</strong>{" "}
          <Placeholder>{PLACEHOLDERS.supportEmail}</Placeholder>
        </li>
        <li>
          <strong>Developer:</strong>{" "}
          <Placeholder>{PLACEHOLDERS.developerName}</Placeholder>
        </li>
      </ul>
      <p>
        See also our <Link href="/privacy">Privacy Policy</Link> for how
        information is processed while your account is active.
      </p>
    </LegalShell>
  );
}
