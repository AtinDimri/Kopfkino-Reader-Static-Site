/**
 * Renders an unconfirmed value so that it is impossible to miss on the live
 * site. Every instance comes from `PLACEHOLDERS` in lib/site.ts.
 */
export default function Placeholder({ children }: { children: string }) {
  return (
    <span
      title="Placeholder — this value must be confirmed by the developer before publishing to Google Play."
      className="mx-0.5 inline-block rounded-sm border border-dashed border-ember/60 bg-ember-wash/70 px-1.5 py-px font-sans text-[0.82em] font-semibold tracking-wide text-ember-deep"
    >
      {children}
    </span>
  );
}
