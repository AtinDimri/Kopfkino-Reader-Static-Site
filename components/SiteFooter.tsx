import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import { PLACEHOLDERS, SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-paper-edge bg-paper-deep/50">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-xl text-ink">{SITE.name}</span>
              <span aria-hidden="true" className="mb-0.5 h-1.5 w-1.5 rounded-full bg-ember" />
            </div>
            <p className="mt-3 max-w-sm font-serif text-[1.05rem] italic leading-relaxed text-ink-soft">
              {SITE.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-faint">
              An {SITE.platform} reading and learning app for EPUB and PDF books.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-ink-soft transition-colors hover:text-ember-deep">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/delete-account"
                  className="text-ink-soft transition-colors hover:text-ember-deep"
                >
                  Account Deletion
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="text-ink-soft transition-colors hover:text-ember-deep">
                  Contact &amp; support
                </Link>
              </li>
              <li className="text-ink-soft">
                <Placeholder>{PLACEHOLDERS.supportEmail}</Placeholder>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper-edge pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            {SITE.platform} application &middot;{" "}
            <span className="font-mono text-[0.95em]">{SITE.packageName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
