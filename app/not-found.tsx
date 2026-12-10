import Link from "next/link";
import Ornament from "@/components/Ornament";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-sm tabular-nums text-ember">404</p>
        <h1 className="mt-6 text-[length:var(--text-title)] leading-tight">
          This page is not in the book.
        </h1>
        <Ornament className="mx-auto mt-9 max-w-[9rem]" />
        <p className="mt-9 text-[1.05rem] leading-relaxed text-ink-soft">
          The page you were looking for does not exist, or it may have moved.
        </p>
        <Link
          href="/"
          className="mt-9 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-ember-deep"
        >
          Back to the beginning
        </Link>
      </div>
    </section>
  );
}
