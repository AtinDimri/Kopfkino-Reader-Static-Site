import type { Metadata } from "next";
import Link from "next/link";
import Callout from "@/components/Callout";
import LegalShell, { type TocEntry } from "@/components/LegalShell";
import Placeholder from "@/components/Placeholder";
import { PLACEHOLDERS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} handles information when you read, use AI-assisted features, build vocabulary and sync your reading across devices.`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy — ${SITE.name}`,
    description: `How ${SITE.name} handles your information.`,
    url: `${SITE.url}/privacy`,
  },
  robots: { index: true, follow: true },
};

const toc: TocEntry[] = [
  { id: "information-we-collect", label: "1. Information we collect" },
  { id: "how-we-use-information", label: "2. How we use information" },
  { id: "third-party-services", label: "3. Third-party services" },
  { id: "data-storage-and-security", label: "4. Storage and security" },
  { id: "data-sharing", label: "5. Data sharing" },
  { id: "data-retention", label: "6. Data retention" },
  { id: "your-choices-and-rights", label: "7. Your choices and rights" },
  { id: "childrens-privacy", label: "8. Children's privacy" },
  { id: "changes-to-this-policy", label: "9. Changes to this policy" },
  { id: "contact-us", label: "10. Contact us" },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title={`${SITE.name} Privacy Policy`}
      effectiveDate={SITE.privacyEffectiveDate}
      toc={toc}
      intro={
        <>
          <p>
            {SITE.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the
            app&rdquo;) is an Android reading and learning application that
            helps users read EPUB and PDF books, explore AI-assisted insights,
            build vocabulary, and track reading progress.
          </p>
          <p className="mt-4">
            This Privacy Policy explains how {SITE.name} handles information when
            you use the application.
          </p>
        </>
      }
    >
      <h2 id="information-we-collect">1. Information We Collect</h2>
      <p>Depending on the features you use, {SITE.name} may process:</p>

      <h3>Account information</h3>
      <ul>
        <li>
          Email address and account identifier when you sign in using Google or
          another supported authentication method.
        </li>
        <li>
          Information necessary to authenticate your account and provide cloud
          features.
        </li>
      </ul>

      <h3>Reading and learning information</h3>
      <ul>
        <li>Book titles, metadata, and reading progress.</li>
        <li>Notes, bookmarks, highlights, and vocabulary records.</li>
        <li>Reading goals, reading activity, and learning-related records.</li>
      </ul>

      <h3>Book files and backups</h3>
      <ul>
        <li>
          EPUB and PDF files that you choose to back up using the available
          backup functionality.
        </li>
        <li>Associated backup metadata needed to restore books.</li>
      </ul>

      <h3>AI-assisted features</h3>
      <ul>
        <li>
          Prompts, selected text, relevant book excerpts, or other information
          submitted when using AI-powered features.
        </li>
        <li>
          This information may be processed by third-party AI service providers
          to generate requested explanations and insights.
        </li>
      </ul>

      <h2 id="how-we-use-information">2. How We Use Information</h2>
      <p>We use information to:</p>
      <ul>
        <li>Provide reading and learning functionality.</li>
        <li>Authenticate users and maintain accounts.</li>
        <li>
          Synchronise supported reading and learning information across devices.
        </li>
        <li>Provide book backup and restoration functionality.</li>
        <li>Generate AI-assisted explanations and learning insights.</li>
        <li>Maintain, troubleshoot, and improve the application.</li>
        <li>Respond to support and account deletion requests.</li>
      </ul>

      <h2 id="third-party-services">3. Third-Party Services</h2>
      <p>
        {SITE.name} uses third-party services to provide certain features. These
        may include:
      </p>

      <h3>Google Firebase</h3>
      <ul>
        <li>Firebase Authentication.</li>
        <li>Cloud Firestore.</li>
      </ul>

      <h3>Google services</h3>
      <ul>
        <li>Google Sign-In.</li>
        <li>Google Drive for user-authorised backup and restoration.</li>
      </ul>

      <h3>AI service providers</h3>
      <ul>
        <li>
          Third-party AI services may process information submitted through
          AI-assisted features.
        </li>
      </ul>

      <Callout title="Developer verification required" tone="ember">
        The exact providers listed above, and the information each one
        processes, must be verified against the Android application
        implementation before this policy is submitted with the Google Play
        listing. Name each AI provider explicitly once confirmed.
      </Callout>

      <h2 id="data-storage-and-security">4. Data Storage and Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect
        information processed by {SITE.name}.
      </p>
      <p>
        Data transmitted through supported Google and Firebase services uses
        encrypted connections. However, no method of electronic storage or
        transmission can be guaranteed to be completely secure.
      </p>

      <h2 id="data-sharing">5. Data Sharing</h2>
      <p>We do not sell users&rsquo; personal information.</p>
      <p>
        Information may be transmitted to service providers when necessary to
        provide authentication, cloud synchronisation, backup, or AI-assisted
        functionality.
      </p>
      <p>
        We may also disclose information where required by applicable law or to
        protect our legal rights and users&rsquo; safety.
      </p>

      <h2 id="data-retention">6. Data Retention</h2>
      <p>
        We retain information for as long as necessary to provide the requested
        functionality and maintain users&rsquo; accounts.
      </p>
      <p>
        When an account deletion request is processed, associated account
        information and cloud data will be deleted or scheduled for deletion,
        subject to applicable legal requirements and technical limitations.
      </p>
      <p>
        Copies stored by third-party services or in their backup systems may
        remain for the period specified by those providers.
      </p>

      <h2 id="your-choices-and-rights">7. Your Choices and Rights</h2>
      <p>Users can:</p>
      <ul>
        <li>Choose whether to use optional cloud backup functionality.</li>
        <li>Choose whether to use AI-assisted features.</li>
        <li>
          Manage or remove locally stored content through available app
          functionality.
        </li>
        <li>
          Request deletion of their account and associated data using the{" "}
          <Link href="/delete-account">Account Deletion</Link> page.
        </li>
      </ul>

      <h2 id="childrens-privacy">8. Children&rsquo;s Privacy</h2>
      <p>
        {SITE.name} is intended for adults aged 18 and above. The application is
        not designed or marketed for children.
      </p>

      <h2 id="changes-to-this-policy">9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy when our application, services, or
        legal obligations change.
      </p>

      <h2 id="contact-us">10. Contact Us</h2>
      <ul>
        <li>
          <strong>App:</strong> {SITE.name}
        </li>
        <li>
          <strong>Developer:</strong>{" "}
          <Placeholder>{PLACEHOLDERS.developerName}</Placeholder>
        </li>
        <li>
          <strong>Email:</strong>{" "}
          <Placeholder>{PLACEHOLDERS.supportEmail}</Placeholder>
        </li>
      </ul>
    </LegalShell>
  );
}
