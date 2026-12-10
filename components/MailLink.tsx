import { DEVELOPER } from "@/lib/site";

/**
 * The support address as a real mailto link. Pass `subject` to prefill the
 * subject line (used for account deletion requests).
 */
export default function MailLink({
  subject,
  className,
}: {
  subject?: string;
  className?: string;
}) {
  const href = subject
    ? `mailto:${DEVELOPER.supportEmail}?subject=${encodeURIComponent(subject)}`
    : `mailto:${DEVELOPER.supportEmail}`;

  return (
    <a
      href={href}
      className={
        className ??
        "text-ember-deep underline decoration-1 underline-offset-4 transition-colors hover:text-ink"
      }
    >
      {DEVELOPER.supportEmail}
    </a>
  );
}
