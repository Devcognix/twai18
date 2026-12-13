"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/marketing/SiteChrome";
import { PricingPlans } from "@/components/marketing/PricingPlans";
import { Reveal, SplitText } from "@/components/motion";
import { SectionHead } from "@/components/home/Kinetic";
import { FEATURE_LABELS, FEATURE_ORDER, PLANS, limitText } from "@/lib/plans";

const faqs = [
  ["How is GST charged?", "Prices are shown before tax. Indian customers pay 18% GST: CGST and SGST when you are billed in Karnataka, IGST everywhere else. Add your GSTIN in Billing details and it appears on every tax invoice so you can claim input tax credit. Customers outside India are billed in US dollars without GST."],
  ["What happens when the trial ends?", "Pro and Elite include one 14-day trial per workspace, with no card needed. When it ends we raise an invoice; pay it within the 3-day grace period to continue, or the workspace moves to Free. Nothing you built is deleted."],
  ["Can I change plans later?", "Yes. Upgrades apply as soon as the payment succeeds and you are only charged for the rest of the current period, with credit for unused time. Downgrades take effect at the next renewal."],
  ["How do renewals work?", "Authorise UPI AutoPay or a card e-mandate at checkout and renewals are collected automatically under RBI's e-mandate rules. Without a mandate, we send an invoice to pay each period."],
  ["What if I go over a limit?", "Existing strategies, deployments and linked accounts keep working. New ones are blocked until you are back under the limit or upgrade. Daily limits reset at midnight IST."],
  ["Does any plan include live trading?", "Not yet. Live order placement is disabled for every plan until the SEBI retail algo framework review and broker approvals are complete. Broker accounts link read-only."],
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-line">
          <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 md:px-10 md:pt-20">
            <div className="max-w-4xl">
              <Reveal immediate className="kicker"><span className="r" />Pricing</Reveal>
              <SplitText immediate as="h1" delay={80} className="mt-6 text-[2.5rem] leading-[1.02] md:text-[4rem] lg:text-[4.5rem]" text={"Free to learn. *Pay when you test more.*"} />
              <Reveal immediate delay={350} as="p" className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-[1.0625rem]">The market pages are free for everyone. Paid plans raise how many strategies, backtests and paper deployments you can run. Every plan includes Indian charge models, the strategy checker and the audit trail. Prices exclude 18% GST.</Reveal>
            </div>
            <Reveal immediate delay={450} className="mt-12"><PricingPlans /></Reveal>
            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[13px] text-muted">
              {["GST invoice with your GSTIN", "UPI AutoPay, cards and netbanking", "Prorated upgrades, cancel any time", "Payments by Razorpay"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check size={13} strokeWidth={1.8} className="text-accent2" />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24" aria-labelledby="compare-h">
          <SectionHead index={1} eyebrow="Compare" title="Every limit, *side by side.*" sub="Limits apply per workspace. Daily limits reset at midnight IST." />
          <span id="compare-h" className="sr-only">Compare limits</span>
          <Reveal className="panel mt-12 overflow-x-auto">
            <table className="table-tw min-w-[640px]">
              <thead><tr><th>Included</th>{PLANS.map((p) => <th key={p.code} className="!text-right">{p.name}</th>)}</tr></thead>
              <tbody>
                {FEATURE_ORDER.map((f) => (
                  <tr key={f}><td>{FEATURE_LABELS[f]}</td>{PLANS.map((p) => <td key={p.code} className="num text-right">{limitText(p.limits[f])}</td>)}</tr>
                ))}
                <tr><td>Free trial</td>{PLANS.map((p) => <td key={p.code} className="text-right text-muted">{p.trial_days ? `${p.trial_days} days` : "—"}</td>)}</tr>
                <tr><td>Support</td>{["Help centre", "Email, 2 business days", "Priority, 4 business hours", "Dedicated manager"].map((x) => <td key={x} className="text-right text-muted">{x}</td>)}</tr>
              </tbody>
            </table>
          </Reveal>
        </section>

        <section className="border-t border-line" aria-labelledby="faq-h">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-[1fr_2fr] md:px-10 md:py-24">
            <div>
              <div className="kicker"><span className="n">02</span><span className="r" />Billing</div>
              <h2 id="faq-h" className="mt-6 font-display text-[2.25rem] font-normal leading-[1.05] tracking-[-0.022em]">Questions people <em>ask us.</em></h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">Something else? Write to <a className="text-accent hover:underline" href="mailto:billing@tradingwave.in">billing@tradingwave.in</a> or call <a className="num text-accent hover:underline" href="tel:+919019088160">+91 90190 88160</a>.</p>
              <Link href="/signup" className="btn-primary mt-8 h-11 px-5">Create a free account <ArrowRight size={14} /></Link>
            </div>
            <dl className="divide-y divide-line">
              {faqs.map(([q, a]) => (
                <div key={q} className="py-6 first:pt-0">
                  <dt className="font-display text-[1.3rem] leading-snug">{q}</dt>
                  <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
