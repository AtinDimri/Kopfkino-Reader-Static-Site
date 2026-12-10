/** A hairline rule with a small centred literary ornament. */
export default function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-paper-edge" />
      <svg width="13" height="13" viewBox="0 0 13 13" className="shrink-0 text-ember/70">
        <path d="M6.5 0.6 L9.2 6.5 L6.5 12.4 L3.8 6.5 Z" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-paper-edge" />
    </div>
  );
}
