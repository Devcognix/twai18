import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { FEATURES, feature } from "@/lib/features";

export function generateStaticParams() { return FEATURES.map((f) => ({ slug: f.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = feature((await params).slug);
  return f ? { title: f.title, description: f.lead, alternates: { canonical: `/platform/${f.slug}/` }, openGraph: { title: `${f.title} · TradingWave`, description: f.lead } } : {};
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = feature((await params).slug);
  if (!f) notFound();
  const others = FEATURES.filter((x) => x.slug !== f.slug);
  return (
    <PageShell>
      <PageHero eyebrow={`Platform · ${f.eyebrow}`} title={f.title} sub={f.lead}>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/signup" className="btn-primary h-12 px-6">Create a free account <ArrowRight size={15} /></Link>
          <Link href={`/login?next=${encodeURIComponent(f.appHref)}`} className="btn-ghost h-12 px-6">{f.appLabel}</Link>
          <span className="text-[13px] text-subtle">Status: {f.status}</span>
        </div>
      </PageHero>
      <section className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="kicker"><span className="n">01</span><span className="r" />Available</div>
          <h2 className="mt-5 font-display text-[2.25rem] font-normal leading-[1.05] tracking-[-0.022em]">What works <em>today.</em></h2>
          <ul className="mt-8 border-t border-line">
            {f.shipped.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-5">
                <span className="num font-display text-[15px] italic text-accent2">{String(i + 1).padStart(2, "0")}</span>
                <div>
                <h3 className="font-display text-[1.3rem] font-normal leading-snug">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
          {f.planned && (
            <div className="mt-8 rounded-2xl border border-dashed border-line p-6">
              <h2 className="font-display text-xl font-normal">Planned</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">{f.planned.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          )}
        </div>
        <aside className="space-y-5">
          <div className="card-premium p-6 md:p-7">
            <h2 className="font-display text-[1.5rem] font-normal">How it <em>works</em></h2>
            <ol className="mt-4 space-y-4">
              {f.steps.map((s, i) => (
                <li key={s} className="flex gap-4"><span className="num w-5 shrink-0 font-display text-lg italic leading-6 text-accent2">{i + 1}</span><span className="text-sm leading-6">{s}</span></li>
              ))}
            </ol>
          </div>
          {f.note && <p className="rounded-2xl border border-warn/40 p-5 text-xs leading-relaxed text-muted">{f.note}</p>}
          <Link href="/platform" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg"><ArrowLeft size={14} /> Platform overview</Link>
        </aside>
      </section>
      <section className="border-t border-line py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="kicker"><span className="n">02</span><span className="r" />Other tools</div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => <Link key={o.slug} href={`/platform/${o.slug}`} className="card-premium hoverable group flex items-center justify-between gap-2 p-5 font-display text-[1.15rem]">{o.title}<ArrowRight size={14} className="shrink-0 text-subtle transition-transform duration-500 group-hover:translate-x-1" /></Link>)}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
