"use client";
import { motion } from "framer-motion";
import { Logo, LogoMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ApiBanner } from "@/components/ApiBanner";
import { SplitText } from "@/components/motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const POINTS = [
  "Save strategies as versions and backtest them on real historical bars",
  "Run them in a paper account with Indian charges",
  "Link Angel One read-only to see funds, positions and holdings",
  "Two-factor sign-in with any authenticator app",
];

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <ApiBanner />
      <div className="grid flex-1 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col px-6 py-6 md:px-12">
          <div className="flex items-center justify-between"><Logo /><ThemeToggle /></div>
          <main id="main" className="flex flex-1 items-center justify-center py-12">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="w-full max-w-sm">
              <h1 className="text-[2.5rem] leading-[1.04]">{title}</h1>
              {subtitle && <p className="mt-3 text-sm leading-relaxed text-muted">{subtitle}</p>}
              <div className="mt-9">{children}</div>
              {footer && <div className="mt-7 text-sm text-muted">{footer}</div>}
            </motion.div>
          </main>
          <p className="text-xs text-subtle">Live trading is subject to SEBI regulations and broker approval.</p>
        </div>
        <aside className="relative hidden overflow-hidden bg-[#14201C] text-[#EDE7DA] dark:border-l dark:border-line dark:bg-surface lg:block">
          <svg aria-hidden className="absolute -bottom-40 -right-40 h-[560px] w-[560px] opacity-[0.06]" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="19.5" fill="none" stroke="#EDE7DA" strokeWidth=".15" />
            <circle cx="20" cy="20" r="17.2" fill="none" stroke="#EDE7DA" strokeWidth=".15" />
            <path d="M8.5 17.5 A8.75 8.75 0 0 1 20 17.5 A8.75 8.75 0 0 0 31.5 17.5" fill="none" stroke="#EDE7DA" strokeWidth=".3" />
            <path d="M20 17.5 V30.5" stroke="#EDE7DA" strokeWidth=".3" />
          </svg>
          <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-[#EDE7DA]/60"><span className="h-px w-8 bg-[#C59A4A]" />With an account</div>
            <div className="max-w-lg">
              <SplitText immediate as="p" delay={200} className="font-display text-[2.6rem] leading-[1.05] tracking-[-0.022em] xl:text-[3.1rem]" text={"Take your time. *The market will still be there.*"} />
              <ul className="mt-10 border-t border-[#EDE7DA]/15 text-sm">
                {POINTS.map((p, i) => (
                  <motion.li key={p} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.6 + i * 0.08 }}
                    className="flex gap-4 border-b border-[#EDE7DA]/15 py-3.5 text-[#EDE7DA]/80">
                    <span className="num font-display italic text-[#D6AE62]">{String(i + 1).padStart(2, "0")}</span>{p}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between text-xs text-[#EDE7DA]/55">
              <span>Live order placement is locked pending SEBI review and broker approval.</span>
              <LogoMark size={28} className="text-[#EDE7DA]/90" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
