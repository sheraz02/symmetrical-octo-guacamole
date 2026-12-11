/** Three stacked planes (the same layers as the hero artwork) and the wordmark. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 28 28" aria-hidden="true" className="size-7">
        <path d="M14 2 26 8 14 14 2 8Z" fill="currentColor" />
        <path d="m2 14 12 6 12-6" fill="none" stroke="#7c87ff" strokeWidth="2.6" />
        <path d="m2 20 12 6 12-6" fill="none" stroke="currentColor" strokeWidth="2.6" />
      </svg>
      <span className="text-[1.1875rem] font-bold tracking-[0.06em] [font-stretch:118%]">REXSIS</span>
    </span>
  );
}
