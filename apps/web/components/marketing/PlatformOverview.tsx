"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketsInMotion } from "@/components/market/MarketsInMotion";
import { SiteFooter, SiteHeader } from "@/components/marketing/SiteChrome";
import { PricingPlans } from "@/components/marketing/PricingPlans";
import { SectionHead } from "@/components/home/Kinetic";
import { Magnetic, Reveal, SplitText } from "@/components/motion";

type Stage = { k: string; t: string; state: "available" | "read-only" | "planned" };
const flow: Stage[] = [
  { k: "Create", t: "Write rules as blocks, in plain English or as JSON. All three produce the same versioned strategy.", state: "available" },
  { k: "Backtest", t: "Replay the strategy bar by bar with Indian charges, slippage and session times.", state: "available" },
  { k: "Analyse", t: "CAGR, Sharpe, Sortino, drawdown, expectancy and the full trade ledger.", state: "available" },
  { k: "Paper trade", t: "Virtual capital, bar-by-bar fills, positions and P&L.", state: "available" },
  { k: "Connect a broker", t: "Angel One SmartAPI, read-only: funds, positions, holdings and order history.", state: "read-only" },
  { k: "Deploy", t: "Exchange-tagged algos with pre-trade risk checks, after regulatory approval.", state: "planned" },
  { k: "Monitor", t: "Audit trail today; live order management and kill switch arrive with live execution.", state: "planned" },
  { k: "Iterate", t: "Change parameters, compare versions and re-validate.", state: "available" },
];

const modules: [string, string, string][] = [
  ["Strategy builder", "Condition blocks with AND/OR groups, stop-loss, target, trailing stop and partial booking. Compiles to a versioned DSL.", "/platform/strategy-builder"],
  ["WaveAI drafts", "Describe an idea; WaveAI drafts the rules, lists what is missing and waits for you to confirm. It cannot place a trade.", "/platform/ai-strategy"],
  ["Backtesting", "Reproducible runs with a result hash. STT, GST and stamp-duty schedules for intraday, delivery and F&O.", "/platform/backtesting"],
  ["Paper trading", "Run a strategy version with virtual capital before any money is at risk.", "/platform/paper-trading"],
  ["Terminal", "Watchlists and candlestick charts for NIFTY, SENSEX, all NIFTY 50 stocks, global indices, futures, FX and live crypto.", "/app/terminal"],
  ["Risk and audit", "Per-strategy exits and sizing, TOTP two-factor, role-based access and a hash-chained audit log.", "/platform/risk-management"],
];

const markets: [string, string][] = [
  ["NSE equity", "India"], ["NSE F&O", "India"], ["BSE", "India"], ["MCX commodities", "India"], ["Currency derivatives", "India, permitted ETCD pairs"],
  ["US equities", "Later"], ["Europe and Asia", "Later"], ["Crypto and FX", "Per jurisdiction"],
];

const STATE: Record<Stage["state"], { label: string; cls: string }> = {
  available: { label: "Available", cls: "text-muted" },
  "read-only": { label: "Read-only", cls: "text-muted" },
  planned: { label: "After approval", cls: "text-warn" },
};

export function PlatformOverview() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-line">
          <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
            <Reveal immediate className="kicker"><span className="r" />The platform</Reveal>
            <SplitText immediate as="h1" delay={80} className="mt-6 max-w-5xl text-[2.5rem] leading-[1.02] md:text-[4rem] lg:text-[5rem]" text={"Write a rule. Test it on real history. *Practise it with paper money.*"} />
            <div className="mt-12 grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div className="max-w-xl">
                <Reveal immediate delay={350} as="p" className="text-[1.0625rem] leading-relaxed text-muted">
                  Strategies are written as blocks, in plain English or in JSON, and saved as versions. Each version can be backtested with Indian charges and then run in a paper account. Orders to a broker stay switched off until regulation allows them.
                </Reveal>
                <Reveal immediate delay={450} className="mt-8 flex flex-wrap gap-3">
                  <Magnetic><Link href="/signup" className="btn-primary h-12 px-6 text-[15px]">Start free <ArrowRight size={15} /></Link></Magnetic>
                  <Link href="/app/backtest" className="btn-ghost h-12 px-6 text-[15px]">Try the backtest lab</Link>
                </Reveal>
                <Reveal immediate delay={550} as="dl" className="mt-12 border-t border-line text-[13.5px]">
                  {[["Stages", "Eight, from writing a rule to improving it"], ["Backtest results", "A SHA-256 hash on every run, so results can be checked"], ["Live orders", "Locked until regulatory approval"]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 border-b border-line py-3.5"><dt className="font-medium">{k}</dt><dd className="text-muted">{v}</dd></div>
                  ))}
                </Reveal>
              </div>
              <Reveal immediate delay={300}><MarketsInMotion defaultId="BTCUSD" height={360} /></Reveal>
            </div>
          </div>
        </section>

        <section id="flow" className="scroll-mt-24 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <SectionHead index={1} eyebrow="Workflow" title="Every strategy takes *the same path.*"
              sub="Nothing reaches a broker without being backtested and run in paper trading first." />
            <Reveal as="ol" className="mt-12 border-t border-line">
              {flow.map((s, i) => (
                <li key={s.k} className="grid gap-1 border-b border-line py-5 md:grid-cols-[3.5rem_14rem_1fr_8rem] md:items-baseline md:gap-6">
                  <span className="num font-display text-lg italic text-accent2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl">{s.k}</span>
                  <span className="text-sm text-muted">{s.t}</span>
                  <span className={`text-[12px] md:text-right ${STATE[s.state].cls}`}>{STATE[s.state].label}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="modules" className="scroll-mt-24 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <SectionHead index={2} eyebrow="Modules" title="What is *inside.*" />
            <Reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {modules.map(([t, d, href], i) => (
                <Link key={t} href={href} className="group flex flex-col bg-surface p-6 transition-colors duration-500 hover:bg-bg md:p-8">
                  <span className="num font-display text-sm italic text-accent2">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-[1.5rem] font-normal leading-tight">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-[13px] text-muted transition-colors group-hover:text-fg">Read more <ArrowRight size={13} className="transition-transform duration-500 group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </Reveal>
            <p className="mt-6 text-[13px] text-subtle">Indicators: EMA, SMA, RSI, MACD, Bollinger Bands, ATR, VWAP, Supertrend and more. Strategy DSL v1 is versioned JSON, so every backtest traces to the exact rules it ran. WaveAI output is not investment advice.</p>
          </div>
        </section>

        <section id="markets" className="scroll-mt-24 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <SectionHead index={3} eyebrow="Markets" title="India first, *the rest later.*"
              sub="Jurisdiction, currency, trading calendar, charges and eligibility are set per market. New markets are added only after legal review." />
            <Reveal className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface"><table className="w-full text-sm">
              <thead><tr className="border-b border-line text-left text-[10.5px] uppercase tracking-[0.1em] text-subtle"><th className="px-5 py-3 font-medium">Market</th><th className="px-5 py-3 font-medium">Coverage</th></tr></thead>
              <tbody>
                {markets.map(([n, s]) => (
                  <tr key={n} className="border-t border-line first:border-t-0"><td className="px-5 py-3.5 font-medium">{n}</td><td className="px-5 py-3.5 text-muted">{s}</td></tr>
                ))}
              </tbody>
            </table></Reveal>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <SectionHead index={4} eyebrow="Pricing" title="Free *to start.*" sub="Prices in rupees before 18% GST. Pro and Elite include a 14-day free trial."
              action={<Link href="/pricing" className="btn-ghost h-11 px-5">Full pricing <ArrowRight size={14} /></Link>} />
            <Reveal className="mt-12"><PricingPlans compact /></Reveal>
          </div>
        </section>

        <section id="compliance" className="scroll-mt-24 pb-20">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <div className="flex flex-col gap-5 rounded-2xl border border-warn/40 p-6 md:flex-row md:items-center md:p-8">
              <div className="flex-1">
                <h2 className="font-display text-[1.5rem] font-normal leading-tight">Live trading is subject to SEBI regulations and broker approval</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Broker order placement and live deployment stay disabled until legal and compliance review under the SEBI retail algo framework, exchange procedures,
                  RBI/FEMA, FIU-IND and DPDP is complete. Backtests and paper trading are simulations and do not guarantee future results. WaveAI output is not investment advice.
                </p>
              </div>
              <Link href="/legal/regulatory" className="btn-ghost h-11 shrink-0 px-5">Regulatory disclosures</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
