"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { cn } from "@/lib/format";
import { ARTICLES } from "@/lib/learn";
import { fmtPct, STATE_LABEL, useMarketFetch, type MoversResponse, type NewsResponse } from "@/lib/market";
import { useSessions } from "@/components/market/Sessions";
import { StatusBadge } from "@/components/market/Status";
import { SectionHead } from "./Kinetic";
import { Reveal } from "@/components/motion";


export function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return <section id={id} className={`relative scroll-mt-24 py-14 md:py-24 ${className}`}><div className="mx-auto max-w-[1440px] px-5 md:px-10">{children}</div></section>;
}

/* ---------------------------------------------------------------- Insights */
function FactCards() {
  const movers = useMarketFetch<MoversResponse>("/market/movers?market=nse&kind=gainers&limit=1", 120000);
  const losers = useMarketFetch<MoversResponse>("/market/movers?market=nse&kind=losers&limit=1", 120000);
  const news = useMarketFetch<NewsResponse>("/news?tags=economy&limit=1", 600000);
  const sess = useSessions();
  const open = (sess.data?.exchanges ?? []).filter((s) => s.mode === "regular" && s.state === "open");
  const total = (sess.data?.exchanges ?? []).filter((s) => s.mode === "regular").length;
  const g = movers.data?.rows[0], l = losers.data?.rows[0], n = news.data?.items[0];
  const facts = [
    { k: "Exchanges open now", v: sess.data ? `${open.length} of ${total}` : null, d: sess.data ? (open.map((s) => s.id).join(", ") || "None of the tracked exchanges is in its regular session") : null, s: "Exchange published hours" },
    { k: "Top NIFTY 50 gainer", v: g ? `${g.symbol} ${fmtPct(g.change_pct)}` : movers.data ? "—" : null, d: movers.data ? (g ? `${g.name} · vs previous close` : movers.data.note) : null, s: movers.data?.source ?? "Yahoo Finance → CNBC" },
    { k: "Top NIFTY 50 decliner", v: l ? `${l.symbol} ${fmtPct(l.change_pct)}` : losers.data ? "—" : null, d: losers.data ? (l ? `${l.name} · vs previous close` : losers.data.note) : null, s: losers.data?.source ?? "Yahoo Finance → CNBC" },
    { k: "Latest economy headline", v: n ? n.source : null, d: n ? n.title : null, s: n ? new Date(n.published_at * 1000).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }) + " IST" : "Publisher RSS", href: n?.url },
  ];
  return (
    <div className="grid sm:grid-cols-2 [&>*]:border-line max-sm:divide-y sm:[&>*:nth-child(-n+2)]:border-b sm:[&>*:nth-child(odd)]:border-r">
      {facts.map((f) => (
        <div key={f.k} className="p-5 md:p-6">
          <div className="text-[11px] uppercase tracking-[0.1em] text-subtle">{f.k}</div>
          <div className="num mt-3 min-h-[2rem] font-display text-[1.6rem] leading-tight">{f.v ?? <span className="inline-block h-5 w-32 animate-pulse rounded-sm bg-raised" />}</div>
          <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-[13px] leading-relaxed text-muted">{f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg hover:underline">{f.d}</a> : f.d}</p>
          <div className="mt-3 text-[11px] text-subtle">Source: {f.s}</div>
        </div>
      ))}
    </div>
  );
}

export function Insights() {
  const movers = useMarketFetch<MoversResponse>("/market/movers?market=nse&kind=gainers&limit=1", 120000);
  const picks = ["backtesting-pitfalls", "options-basics", "position-sizing", "reading-rsi"].map((s) => ARTICLES.find((a) => a.slug === s)!);
  return (
    <Section id="insights">
      <SectionHead index={6} eyebrow="Today in the data" title="What the numbers say today, *and how to read them.*"
        sub="The facts are worked out from the same feeds as the board above. The articles explain the ideas behind them. We don't publish buy or sell calls."
        action={<Link href="/learn" className="btn-ghost h-11 px-5">All articles <ArrowRight size={14} /></Link>} />
      <Reveal className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <h3 className="font-display text-lg font-normal italic">Today in the data</h3>
            {movers.data ? <StatusBadge status={movers.data.status} /> : null}
          </div>
          <FactCards />
        </div>
        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="border-b border-line px-5 py-3.5"><h3 className="font-display text-lg font-normal italic">Worth reading</h3></div>
            <ul className="divide-y divide-line">
              {picks.map((a, i) => (
                <li key={a.slug}>
                  <Link href={`/learn/${a.slug}`} className="group flex items-baseline gap-4 px-5 py-4 transition-colors duration-300 hover:bg-raised/40">
                    <span className="num font-display text-sm italic text-accent2">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-medium leading-snug transition-transform duration-500 ease-out group-hover:translate-x-1">{a.title}</span>
                    <span className="hidden shrink-0 text-[12px] text-subtle sm:inline">{a.category} · {a.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-dashed border-line px-5 py-4">
            <h3 className="text-[13px] font-semibold">About tips and targets</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">We don&apos;t publish buy or sell calls, price targets or daily outlooks. If research ever appears here, it will come from SEBI-registered research analysts and carry their registration details.</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- Platform intro */
const TOOLS: { href: string; name: string; what: string; status: string }[] = [
  { href: "/platform/strategy-builder", name: "Strategy builder", what: "Entry and exit rules as blocks, in plain English or as JSON. Every save is a new version, checked before it can run.", status: "Available" },
  { href: "/platform/ai-strategy", name: "WaveAI drafts", what: "Describe an idea and WaveAI writes the rules, lists what it assumed and waits for you to confirm. It cannot place orders.", status: "Available" },
  { href: "/platform/backtesting", name: "Backtesting", what: "Replays a strategy bar by bar on real history, with brokerage, STT, GST, stamp duty and slippage. Same inputs, same result.", status: "Available" },
  { href: "/platform/paper-trading", name: "Paper trading", what: "Runs a strategy in a virtual account at market prices and tracks orders, positions and P&L. Nothing goes to a broker.", status: "Available" },
  { href: "/platform/brokers", name: "Broker link", what: "Connect Angel One SmartAPI to see funds, positions, holdings and order history beside your strategies.", status: "Read-only" },
  { href: "/platform/risk-management", name: "Risk controls", what: "Stops, targets and trailing exits in every strategy, risk-based sizing, two-factor sign-in and a tamper-evident audit log.", status: "Available" },
];

const STEPS: { n: string; t: string; d: string; locked?: boolean }[] = [
  { n: "1", t: "Write the rule down", d: "Say what you would buy, when you would sell and how much you would risk. Use blocks, plain English or JSON; WaveAI can draft it for you to check." },
  { n: "2", t: "Test it on real history", d: "Replay the rule over years of real prices with Indian charges and slippage. See the drawdowns as well as the returns." },
  { n: "3", t: "Practise with paper money", d: "Run it in a virtual account at market prices for as long as you like. No broker, no real money, no pressure." },
  { n: "4", t: "Go live, later", d: "Live orders stay off for everyone until the SEBI retail-algo review, exchange approval and broker empanelment are done.", locked: true },
];

export function PlatformIntro() {
  return (
    <Section id="platform">
      <SectionHead index={7} eyebrow="How it works" title="Three steps, *at your own pace.*"
        sub="The tools behind the market pages. Nothing you build here can reach a broker today, and that is on purpose."
        action={<Link href="/platform" className="btn-ghost h-11 px-5">Platform overview <ArrowRight size={14} /></Link>} />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((st, i) => (
          <Reveal as="li" key={st.n} delay={i * 110} className={cn("flex flex-col bg-surface p-6 md:p-8", st.locked && "bg-bg")}>
            <span className={cn("font-display text-[3.5rem] font-light leading-none", st.locked ? "text-subtle" : "text-accent2")}>{st.n}</span>
            <h3 className="mt-8 font-display text-[1.5rem] font-normal leading-tight">{st.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{st.d}</p>
            {st.locked && <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-warn/40 px-2.5 py-1 text-[11px] font-medium text-warn"><Lock size={11} /> Locked</span>}
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-10">
        <ul className="border-t border-line">
          {TOOLS.map((t) => (
            <li key={t.href} className="border-b border-line">
              <Link href={t.href} className="group grid gap-1 py-5 md:grid-cols-[15rem_1fr_7rem_2rem] md:items-baseline md:gap-8">
                <span className="font-display text-xl transition-transform duration-500 ease-out group-hover:translate-x-1.5">{t.name}</span>
                <span className="text-sm leading-relaxed text-muted">{t.what}</span>
                <span className="text-[12px] text-subtle md:text-right">{t.status}</span>
                <ArrowUpRight size={16} className="hidden self-center text-subtle transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- How it is built */
const WHY: [string, string][] = [
  ["Every number has a source", "A scheduled pipeline fetches each instrument through a chain of free sources and records which one answered. You see the source, the status and the time beside every price. If all sources fail, we show the last real value marked stale, never an invented one."],
  ["Tests you can repeat", "Each backtest stores its inputs and a result hash, and indicators only ever see bars up to their own. Run it again tomorrow and you get the same answer."],
  ["Your account, locked properly", "Two-factor sign-in with any authenticator app, role-based access, broker credentials encrypted with AES-256-GCM, and an append-only audit log."],
];

export function WhyTradingWave() {
  return (
    <Section id="why">
      <SectionHead index={8} eyebrow="Why trust it" title="Things you can *check for yourself.*" />
      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {WHY.map(([t, d], i) => (
          <Reveal key={t} delay={i * 120} className="border-t border-fg/80 pt-6">
            <h3 className="font-display text-[1.5rem] font-normal leading-tight">{t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-12 text-[13px] text-subtle">Backtests and paper trading are simulations and do not guarantee future results. <Link href="/data-sources" className="link-draw text-fg">See every data source and its status right now</Link>.</p>
    </Section>
  );
}

/* ---------------------------------------------------------------- CTA */
export function FinalCta() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.015em]">Start with a free account</h2>
          <p className="mt-1 text-sm text-muted">Market pages, the backtest lab, paper trading and WaveAI. No card required; two-factor sign-in available.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link href="/signup" className="btn-primary h-10 px-4">Create a free account <ArrowRight size={15} /></Link>
          <Link href="/pricing" className="btn-ghost h-10 px-4">See pricing</Link>
        </div>
      </div>
    </section>
  );
}

export { STATE_LABEL };
