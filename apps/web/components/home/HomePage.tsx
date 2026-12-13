"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/marketing/SiteChrome";
import { Hero } from "@/components/home/Hero";
import { SectionHead } from "@/components/home/Kinetic";
import { Insights, PlatformIntro, Section, WhyTradingWave } from "@/components/home/Sections";
import { MarketTicker, TickerLegend } from "@/components/market/Ticker";
import { MarketsInMotion } from "@/components/market/MarketsInMotion";
import { GlobalOverview } from "@/components/market/Overview";
import { MoversScanner } from "@/components/market/Movers";
import { NewsGrid } from "@/components/market/News";
import { EconomicCalendar } from "@/components/market/EconomicCalendar";
import { ConnectionNotice } from "@/components/market/Status";
import { Lazy } from "@/components/site/Lazy";
import { Reveal } from "@/components/motion";

export function HomePage() {
  const [chartId, setChartId] = useState<string | undefined>(undefined);
  const [chartKey, setChartKey] = useState(0);
  const openChart = (id: string) => {
    setChartId(id); setChartKey((k) => k + 1);
    document.getElementById("markets-in-motion")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const more = (href: string, label: string) => <Link href={href} className="btn-ghost h-11 px-5">{label} <ArrowRight size={14} /></Link>;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <MarketTicker />
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-10"><TickerLegend /><ConnectionNotice className="!py-1.5" /></div>

        <Section id="markets-in-motion">
          <SectionHead index={1} eyebrow="The chart" title="Any instrument, *candle by candle.*"
            sub="NIFTY 50, SENSEX, every NIFTY 50 stock, world indices, futures, currencies and crypto, with the source named under the chart. Add volume, moving averages, VWAP, Bollinger Bands, Supertrend, RSI or MACD." />
          <Reveal className="mt-12"><MarketsInMotion key={chartKey} defaultId={chartId} /></Reveal>
        </Section>

        <Section id="overview">
          <SectionHead index={2} eyebrow="Around the world" title="Region by region, *in local time.*"
            sub="Indices, currencies and crypto grouped by where they trade, with each exchange's session shown in its own time. Choose one to open it in the chart above."
            action={more("/markets", "Markets dashboard")} />
          <div className="mt-12"><Lazy minHeight={900}><GlobalOverview onPick={openChart} /></Lazy></div>
        </Section>

        <Section id="movers">
          <SectionHead index={3} eyebrow="Who moved" title="The day's biggest moves *in the NIFTY 50.*"
            sub="Gainers, losers and the most traded, worked out from delayed quotes for all fifty stocks. Crypto movers come from live exchange data." />
          <div className="mt-12"><Lazy minHeight={520}><MoversScanner onPick={openChart} /></Lazy></div>
        </Section>

        <Section id="news">
          <SectionHead index={4} eyebrow="In the papers" title="What India's business press *is reporting.*"
            sub="Headlines from the Economic Times, Mint, Business Standard, BusinessLine and Google News, with duplicates removed. Each one links to the publisher; we don't republish articles."
            action={more("/news", "All news")} />
          <div className="mt-12"><Lazy minHeight={600}><NewsGrid limit={6} /></Lazy></div>
        </Section>

        <Section id="calendar">
          <SectionHead index={5} eyebrow="The week ahead" title="Rate decisions and *data that moves markets.*"
            sub="Central-bank decisions, inflation, GDP, jobs and PMI, with the previous, forecast and actual figures. Times are in IST."
            action={more("/calendar", "Full calendar")} />
          <div className="mt-12"><Lazy minHeight={420}><EconomicCalendar compact /></Lazy></div>
        </Section>

        <Lazy minHeight={700}><Insights /></Lazy>
        <PlatformIntro />
        <WhyTradingWave />
      </main>
      <SiteFooter />
    </>
  );
}
