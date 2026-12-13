"use client";
import Link from "next/link";
import { memo } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/format";
import { fmtChange, fmtPct, fmtPrice, useMarketSubscription, useQuote } from "@/lib/market";
import { Ago, FlashNumber, StatusBadge } from "@/components/market/Status";
import { useSessions, SessionChip } from "@/components/market/Sessions";
import { Magnetic, Parallax, Reveal, SplitText } from "@/components/motion";

const BOARD = ["NIFTY50", "SENSEX", "BANKNIFTY", "NIFTYFIN", "INDIAVIX", "USDINR", "GOLD", "BTCUSD"];
const NAMES: Record<string, string> = { NIFTY50: "NIFTY 50", SENSEX: "SENSEX", BANKNIFTY: "BANK NIFTY", NIFTYFIN: "FINNIFTY", INDIAVIX: "INDIA VIX", USDINR: "USD/INR", GOLD: "Gold", BTCUSD: "BTC/USD" };

const BoardRow = memo(function BoardRow({ id }: { id: string }) {
  const q = useQuote(id);
  const has = !!q && q.price !== null;
  const tone = !has ? "" : (q!.change ?? 0) > 0 ? "text-up" : (q!.change ?? 0) < 0 ? "text-down" : "text-muted";
  return (
    <tr className="group border-t border-line transition-colors duration-300 first:border-t-0 hover:bg-raised/40">
      <td className="py-3 pl-5 pr-2">
        <div className="text-[13.5px] font-medium text-fg">{q?.short ?? NAMES[id] ?? id}</div>
        <div className="truncate text-[11px] text-subtle sm:hidden">{q?.source ?? ""}</div>
      </td>
      <td className="px-2 py-3 text-right">
        {has ? <FlashNumber value={q!.price} text={fmtPrice(q!.price, q!.decimals)} className="text-[14px] font-medium" />
          : <span className="text-[12px] text-subtle">{q ? "Unavailable" : <span className="inline-block h-3.5 w-16 animate-pulse rounded-sm bg-raised align-middle" />}</span>}
      </td>
      <td className={cn("num hidden px-2 py-3 text-right text-[13px] md:table-cell", tone)}>{has ? fmtChange(q!.change, q!.decimals) : ""}</td>
      <td className={cn("num px-2 py-3 text-right text-[13px]", tone)}>{has ? fmtPct(q!.change_pct) : ""}</td>
      <td className="px-2 py-3">{q && <StatusBadge status={q.status} />}</td>
      <td className="hidden max-w-[180px] truncate py-3 pl-2 pr-5 text-[12px] text-subtle xl:table-cell" title={q?.source ?? undefined}>{q?.source ?? ""}</td>
    </tr>
  );
});

function MarketBoard() {
  useMarketSubscription(BOARD);
  const { data } = useSessions();
  const nifty = useQuote("NIFTY50");
  const ex = (data?.exchanges ?? []).filter((s) => ["NSE", "BSE", "NYSE", "LSE", "TSE", "HKEX", "CRYPTO"].includes(s.id));
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-glass">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div className="flex items-baseline gap-3">
          <h2 className="font-display text-[1.375rem] font-normal italic leading-none">Right now</h2>
          {nifty?.last_update ? <Ago ts={nifty.last_update} prefix="NIFTY updated " className="hidden text-[12px] text-subtle sm:inline" /> : null}
        </div>
        <Link href="/markets" className="link-draw inline-flex items-center gap-1 text-[13px] text-fg">All markets <ArrowUpRight size={13} /></Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[340px] text-left">
          <thead>
            <tr className="border-b border-line text-[10.5px] uppercase tracking-[0.1em] text-subtle">
              <th className="py-2.5 pl-5 pr-2 font-medium">Instrument</th>
              <th className="px-2 py-2.5 text-right font-medium">Last</th>
              <th className="hidden px-2 py-2.5 text-right font-medium md:table-cell">Change</th>
              <th className="px-2 py-2.5 text-right font-medium">%</th>
              <th className="px-2 py-2.5 font-medium">Status</th>
              <th className="hidden py-2.5 pl-2 pr-5 font-medium xl:table-cell">Source</th>
            </tr>
          </thead>
          <tbody>{BOARD.map((id) => <BoardRow key={id} id={id} />)}</tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-raised/30 px-5 py-3">
        <span className="mr-1 text-[11px] uppercase tracking-[0.1em] text-subtle">Sessions</span>
        {ex.length ? ex.map((s) => <SessionChip key={s.id} s={s} />) : Array.from({ length: 6 }).map((_, i) => <span key={i} className="h-5 w-20 animate-pulse rounded-full bg-raised" />)}
      </div>
    </div>
  );
}

/* Hand-drawn tide: nine sine lines, each two periods wide so a -50% drift loops without a seam. Computed once at
   module load, so the server and the browser draw the same paths. */
const W = 2400, PERIOD = 1200;
const TIDE = Array.from({ length: 9 }, (_, k) => {
  const base = 40 + k * 26, amp = 9 + k * 2.2, phase = k * 0.55;
  let d = "";
  for (let x = 0; x <= W; x += 24) {
    const y = base + amp * Math.sin((2 * Math.PI * x) / PERIOD + phase) + 4 * Math.sin((2 * Math.PI * x) / (PERIOD / 3) + k);
    d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
  }
  return { d, dur: 70 + k * 9, brass: k === 5 };
});

function Tide() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[300px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_85%,transparent)] md:h-[340px]">
      <Parallax speed={-0.08}>
        {TIDE.map((t, i) => (
          <svg key={i} className="tide-line absolute left-0 top-0 h-[300px] w-[2400px] md:h-[340px]" viewBox="0 0 2400 300" preserveAspectRatio="none" style={{ ["--tide" as string]: `${t.dur}s` }}>
            <path d={t.d} fill="none" stroke={t.brass ? "rgb(var(--brass))" : "rgb(var(--fg))"} strokeOpacity={t.brass ? 0.7 : 0.09} strokeWidth={t.brass ? 1.1 : 1} vectorEffect="non-scaling-stroke" />
          </svg>
        ))}
      </Parallax>
    </div>
  );
}

const FACTS: [string, string][] = [
  ["Indian markets", "NIFTY, SENSEX and every NIFTY 50 stock, delayed, with the source and time beside each price."],
  ["Crypto", "Bitcoin, Ether, Solana and XRP streamed live from Coinbase, with Kraken as the fallback."],
  ["Backtesting", "Your rules replayed on real historical bars, with Indian charges and slippage included."],
  ["Paper trading", "Virtual money at market prices. Orders never reach a broker."],
  ["Live orders", "Switched off until SEBI review and broker approval are complete."],
];

export function Hero() {
  return (
    <section className="relative">
      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <Tide />
        <div className="relative">
          <Reveal immediate className="kicker"><span className="r" />NSE · BSE · MCX · and the world</Reveal>
          <SplitText immediate as="h1" delay={120} className="mt-7 text-hero font-normal"
            text={"The market, as it is.\n*Practise before*\n*it costs you.*"} />
        </div>
        <div className="relative mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="max-w-xl">
            <Reveal immediate delay={500} as="p" className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              TradingWave shows Indian and world markets with the source and time on every price. When you have an idea,
              write it down as a rule, test it on years of real prices, and run it with paper money first. We don&apos;t give tips,
              and live orders stay switched off until the approvals are in place.
            </Reveal>
            <Reveal immediate delay={620} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic><Link href="/signup" className="btn-primary h-12 px-6 text-[15px]">Start free <ArrowRight size={15} /></Link></Magnetic>
              <Link href="/markets" className="btn-ghost h-12 px-6 text-[15px]">See today&apos;s markets</Link>
            </Reveal>
            <Reveal immediate delay={760} as="dl" className="mt-12 border-t border-line text-[13.5px]">
              {FACTS.map(([k, v], i) => (
                <div key={k} className="grid grid-cols-[2rem_7.5rem_1fr] gap-3 border-b border-line py-3.5">
                  <dt className="contents"><span className="num font-display text-[14px] italic text-accent2">{String(i + 1).padStart(2, "0")}</span><span className="font-medium text-fg">{k}</span></dt>
                  <dd className={cn("text-muted", i === FACTS.length - 1 && "text-warn")}>{v}</dd>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal immediate delay={400}><MarketBoard /></Reveal>
        </div>
      </div>
    </section>
  );
}
