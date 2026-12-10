import type { ReactNode } from "react";

/** A restrained, bordered aside for information a reader must not miss. */
export default function Callout({
  title,
  children,
  tone = "neutral",
}: {
  title?: string;
  children: ReactNode;
  tone?: "neutral" | "ember";
}) {
  const toneClasses =
    tone === "ember"
      ? "border-ember/40 bg-ember-wash/55"
      : "border-paper-edge bg-paper-deep/60";

  return (
    <aside className={`rounded-lg border px-5 py-5 sm:px-6 ${toneClasses}`}>
      {title && (
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ember-deep">
          {title}
        </p>
      )}
      <div className={`text-[0.97rem] leading-relaxed text-ink-soft ${title ? "mt-3" : ""}`}>
        {children}
      </div>
    </aside>
  );
}
