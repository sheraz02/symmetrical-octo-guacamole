import { brandPaths, type BrandIconName } from "@/lib/brand-paths";

export function BrandIcon({ name, className }: { name: BrandIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={brandPaths[name]} />
    </svg>
  );
}
