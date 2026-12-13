"use client";
import { cn } from "@/lib/format";
import { Reveal, Rule, SplitText } from "@/components/motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: EASE },
} as const;

/** Editorial section heading: a hairline that draws itself, the section number and name on the left,
    a large serif headline that rises word by word on the right, and an optional link. */
export function SectionHead({ index, eyebrow, title, sub, action, className }: { index?: number; eyebrow: string; title: string; sub?: string; align?: "left" | "center"; action?: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Rule />
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 md:mt-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
        <Reveal className="kicker self-start">
          {index !== undefined && <span className="n">{String(index).padStart(2, "0")}</span>}
          <span className="r" />{eyebrow}
        </Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SplitText as="h2" text={title} className="font-display text-h2x font-normal" />
            {sub && <Reveal as="p" delay={180} className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted md:text-base">{sub}</Reveal>}
          </div>
          {action && <Reveal delay={260} className={cn("shrink-0")}>{action}</Reveal>}
        </div>
      </div>
    </div>
  );
}
