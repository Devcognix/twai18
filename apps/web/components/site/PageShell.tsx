import { SiteFooter, SiteHeader } from "@/components/marketing/SiteChrome";
import { Reveal, SplitText } from "@/components/motion";

/* Sections inside a page are numbered automatically (01, 02, …) with a CSS counter, so pages never hand-number. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (<><SiteHeader /><main id="main" className="[counter-reset:sec]">{children}</main><SiteFooter /></>);
}

/** Page title block: a kicker, one large serif headline that rises word by word, one plain paragraph. */
export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-12 md:px-10 md:pb-16 md:pt-20">
        <Reveal immediate className="kicker"><span className="r" />{eyebrow}</Reveal>
        <SplitText immediate as="h1" text={title} delay={80} className="mt-6 max-w-5xl text-[2.5rem] leading-[1.02] md:text-[4rem] lg:text-[4.5rem]" />
        {sub && <Reveal immediate delay={350} as="p" className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-[1.0625rem]">{sub}</Reveal>}
        {children && <Reveal immediate delay={450} className="mt-8">{children}</Reveal>}
      </div>
    </section>
  );
}

export function Block({ eyebrow, title, sub, children, id }: { eyebrow?: string; title: string; sub?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-line py-14 [counter-increment:sec] md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <div className="kicker self-start"><span className="n before:content-[counter(sec,decimal-leading-zero)]" /><span className="r" />{eyebrow ?? "Section"}</div>
          <div>
            <SplitText as="h2" text={title} className="font-display text-[2rem] font-normal leading-[1.06] tracking-[-0.022em] md:text-[2.75rem]" />
            {sub && <Reveal as="p" delay={150} className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted md:text-base">{sub}</Reveal>}
          </div>
        </div>
        <Reveal delay={150} className="mt-10">{children}</Reveal>
      </div>
    </section>
  );
}
