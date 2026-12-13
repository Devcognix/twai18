"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo, LogoMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/format";
import { FOOTER, MARKET_LINKS, PLATFORM_LINKS, PRIMARY_NAV } from "@/components/site/nav";
import { ConsentBanner } from "@/components/site/Consent";
import { FeedPill } from "@/components/market/FeedPill";
import { Magnetic, Reveal, ScrollProgress, SplitText } from "@/components/motion";

type MenuKey = "markets" | "platform" | null;
const EASE = [0.16, 1, 0.3, 1] as const;

function MegaMenu({ which, onClose }: { which: "markets" | "platform"; onClose: () => void }) {
  const links = which === "markets" ? MARKET_LINKS : PLATFORM_LINKS;
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.35, ease: EASE }}
      className="absolute left-1/2 top-full z-50 mt-3 w-[min(92vw,640px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-surface shadow-glass">
      <div className="flex items-baseline justify-between border-b border-line px-5 pb-3 pt-4">
        <span className="font-display text-lg italic">{which === "markets" ? "Markets" : "The platform"}</span>
        <Link href={which === "markets" ? "/markets" : "/platform"} onClick={onClose} className="link-draw text-[12px] text-muted hover:text-fg">{which === "markets" ? "Open the dashboard" : "Overview"}</Link>
      </div>
      <ul className="grid gap-px bg-line sm:grid-cols-2">
        {links.map((l, i) => (
          <li key={l.href} className="bg-surface">
            <Link href={l.href} onClick={onClose} className="group flex gap-3 px-5 py-3.5 transition-colors duration-300 hover:bg-raised/50">
              <span className="num w-5 pt-0.5 font-display text-[13px] italic text-accent2">{String(i + 1).padStart(2, "0")}</span>
              <span><span className="block text-sm font-medium text-fg">{l.label}</span><span className="mt-0.5 block text-xs text-subtle">{l.desc}</span></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-5 py-3 text-xs text-muted">
        {which === "markets" ? "Every number is labelled live, delayed, closed or stale, with its source." : "Live order placement stays off until SEBI and broker approval."}
      </div>
    </motion.div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const { status } = useAuth();
  const pathname = usePathname() || "/";
  const authed = status === "authed" || status === "offline";
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setOpen(false); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [open]);
  const enter = (m: MenuKey) => { if (closeT.current) clearTimeout(closeT.current); setMenu(m); };
  const leave = () => { closeT.current = setTimeout(() => setMenu(null), 160); };
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <ScrollProgress />
      <header className={cn("sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75" : "border-transparent bg-bg")}>
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[76px] md:px-10">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((n) => (
              <div key={n.href} className="relative" onMouseEnter={() => n.menu && enter(n.menu)} onMouseLeave={() => n.menu && leave()}>
                {n.menu ? (
                  <button aria-expanded={menu === n.menu} aria-haspopup="true" onClick={() => setMenu(menu === n.menu ? null : n.menu!)}
                    className={cn("flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[14px] transition-colors duration-300", active(n.href) || menu === n.menu ? "text-fg" : "text-muted hover:text-fg")}>
                    {n.label} <ChevronDown size={13} strokeWidth={1.6} className={cn("transition-transform duration-500", menu === n.menu && "rotate-180")} />
                  </button>
                ) : (
                  <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cn("relative block whitespace-nowrap px-3 py-2 text-[14px] transition-colors duration-300", active(n.href) ? "text-fg" : "text-muted hover:text-fg")}>
                    {n.label}
                    <span aria-hidden className={cn("absolute left-1/2 top-[calc(100%-2px)] h-1 w-1 -translate-x-1/2 rounded-full bg-brass transition-opacity", active(n.href) ? "opacity-100" : "opacity-0")} />
                  </Link>
                )}
                <AnimatePresence>{n.menu && menu === n.menu && <MegaMenu which={n.menu} onClose={() => setMenu(null)} />}</AnimatePresence>
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <FeedPill compactUntil="min-[1600px]" className="hidden md:inline-flex" />
            <ThemeToggle />
            {authed ? (
              <Magnetic><Link href="/app" className="btn-primary hidden h-10 px-5 sm:inline-flex">Open dashboard <ArrowRight size={14} /></Link></Magnetic>
            ) : (
              <>
                <Link href="/login" className="hidden px-3 text-[14px] text-muted transition-colors hover:text-fg sm:inline">Sign in</Link>
                <Magnetic><Link href="/signup" className="btn-primary hidden h-10 px-5 sm:inline-flex">Start free</Link></Magnetic>
              </>
            )}
            <button className="btn-ghost h-10 w-10 !p-0 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
              {open ? <X size={17} strokeWidth={1.6} /> : <Menu size={17} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}
              className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-bg md:h-[calc(100dvh-76px)] lg:hidden">
              <div className="px-5 pb-10 pt-4">
                <ul className="divide-y divide-line border-b border-line">
                  {[{ href: "/markets", label: "Markets" }, { href: "/platform", label: "Platform" }, { href: "/news", label: "News" }, { href: "/learn", label: "Learn" }, { href: "/pricing", label: "Pricing" }, { href: "/about", label: "About" }].map((l, i) => (
                    <motion.li key={l.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.04 * i }}>
                      <Link href={l.href} className="flex items-baseline justify-between py-3.5 font-display text-[1.75rem] leading-tight">
                        {l.label}<span className="num font-sans text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 text-[11px] font-medium uppercase tracking-[0.12em] text-subtle">Markets</div>
                <ul className="mt-2 grid grid-cols-2 gap-x-4">
                  {MARKET_LINKS.slice(1).map((l) => <li key={l.href}><Link href={l.href} className="block py-1.5 text-sm text-muted hover:text-fg">{l.label}</Link></li>)}
                </ul>
                <div className="mt-6 text-[11px] font-medium uppercase tracking-[0.12em] text-subtle">Platform</div>
                <ul className="mt-2 grid grid-cols-2 gap-x-4">
                  {PLATFORM_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="block py-1.5 text-sm text-muted hover:text-fg">{l.label}</Link></li>)}
                </ul>
                <div className="mt-8 flex gap-2">
                  {authed ? <Link href="/app" className="btn-primary h-12 flex-1">Open dashboard</Link> : <>
                    <Link href="/login" className="btn-ghost h-12 flex-1">Sign in</Link>
                    <Link href="/signup" className="btn-primary h-12 flex-1">Start free</Link></>}
                </div>
                <FeedPill className="mt-4" />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <div className="kicker"><span className="r" />Start here</div>
            <SplitText as="p" className="mt-5 max-w-2xl font-display text-[2.25rem] leading-[1.04] tracking-[-0.025em] md:text-[3.25rem]" text={"Start with the data. *Then write your first rule.*"} />
          </div>
          <Reveal className="flex flex-wrap gap-3 lg:justify-end" delay={200}>
            <Magnetic><Link href="/signup" className="btn-primary h-12 px-6 text-[15px]">Create a free account <ArrowRight size={15} /></Link></Magnetic>
            <Link href="/app/backtest" className="btn-ghost h-12 px-6 text-[15px]">Try the backtest lab</Link>
          </Reveal>
        </div>
        <div className="grid gap-12 py-14 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">Market data, backtesting and paper trading for people learning to trade in India. Made in Bengaluru.</p>
            <a href="tel:+919019088160" className="num link-draw mt-6 inline-block text-sm text-fg">+91 90190 88160</a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER.map((col) => (
              <div key={col.title}>
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-subtle">{col.title}</div>
                <ul className="space-y-2.5 text-sm text-muted">
                  {col.links.map(([l, href]) => <li key={href}><Link href={href} className="link-draw transition-colors hover:text-fg">{l}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden px-5 md:px-10">
        <div className="mx-auto flex max-w-[1440px] translate-y-[14%] items-end gap-[2.2vw] leading-none opacity-[0.075] min-[1440px]:gap-8">
          <LogoMark size={120} className="mb-[2.4vw] hidden h-[9vw] w-[9vw] max-w-[136px] md:block min-[1440px]:mb-9" />
          <span className="whitespace-nowrap pt-[3vw] font-display text-[18vw] leading-[0.92] tracking-[-0.045em] text-fg md:text-[15vw] min-[1440px]:text-[214px]">Trading<em>Wave</em></span>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-xs leading-relaxed text-subtle md:flex-row md:justify-between md:px-10">
          <p className="max-w-3xl">© {new Date().getFullYear()} TradingWave. Market data is shown with its source, status and time. It is not an offer or investment advice. Trading in securities and derivatives carries a risk of loss.</p>
          <p className="flex shrink-0 items-center gap-1.5">Live trading needs regulatory and broker approval. <Link href="/legal/regulatory" className="inline-flex items-center gap-0.5 text-muted hover:text-fg">Details <ArrowUpRight size={11} /></Link></p>
        </div>
      </div>
      <ConsentBanner />
    </footer>
  );
}
