import Link from "next/link";
import { cn } from "@/lib/format";

/* The Tide Seal.
   A monogram T inside a struck coin. The crossbar is exactly one wave cycle, two arcs of equal radius (8.75)
   meeting at the stem, so the T and the wave are one gesture. A brass hairline ring makes it a seal, and a brass
   moon sits over the trough: the tide follows the moon. Geometry is on a 40-unit grid; strokes are optically
   weighted (stem 2.6, wave 2.2) so the bar does not look heavier than the stem at small sizes. */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={cn("shrink-0 text-fg", className)}>
      <circle cx="20" cy="20" r="20" fill="currentColor" />
      {size >= 24 && <circle cx="20" cy="20" r="17.2" fill="none" stroke="rgb(var(--brass))" strokeOpacity=".6" strokeWidth=".6" />}
      <path d="M8.5 17.5 A8.75 8.75 0 0 1 20 17.5 A8.75 8.75 0 0 0 31.5 17.5" fill="none" stroke="rgb(var(--bg))" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 17.5 V30.5" stroke="rgb(var(--bg))" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="28.6" cy="10.6" r="1.65" fill="rgb(var(--brass))" />
    </svg>
  );
}

/** Wordmark: Newsreader roman + italic. The italic W is pulled in 0.02em so "gW" reads as one word. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-[1.32rem] font-[480] leading-none tracking-[-0.012em] [font-variation-settings:'opsz'_36]", className)}>
      Trading<em className="-ml-[0.02em] font-[430] italic">Wave</em>
    </span>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label="TradingWave home">
      <LogoMark size={28} className="transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:rotate-[-8deg]" />
      <Wordmark />
    </Link>
  );
}
