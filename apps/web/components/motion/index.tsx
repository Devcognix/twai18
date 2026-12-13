"use client";
/* Motion primitives. Every effect animates transform or opacity only, is driven by CSS transitions that a shared
   IntersectionObserver switches on, and is switched off by prefers-reduced-motion (see globals.css). */
import { createElement, Fragment, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";

type Tag = "h1" | "h2" | "h3" | "p" | "div" | "span" | "li" | "section" | "ul" | "ol" | "dl";

/* One observer for the whole page: elements get the "in" class once, the first time they enter. */
let io: IntersectionObserver | null = null;
const seen = new WeakMap<Element, () => void>();
function observe(el: Element, cb: () => void) {
  if (typeof IntersectionObserver === "undefined") { cb(); return () => {}; }
  if (!io) io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { seen.get(e.target)?.(); seen.delete(e.target); io!.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
  seen.set(el, cb); io.observe(el);
  return () => { seen.delete(el); io?.unobserve(el); };
}

export function useInView<T extends Element>(immediate = false) {
  const ref = useRef<T>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (immediate) { const id = requestAnimationFrame(() => requestAnimationFrame(() => setIn(true))); return () => cancelAnimationFrame(id); }
    return observe(el, () => setIn(true));
  }, [immediate]);
  return [ref, inView] as const;
}

/** Headline that rises word by word out of a mask. Wrap words in *asterisks* to set them in italic. */
export function SplitText({ text, as = "h2", className, delay = 0, immediate = false, id }: { text: string; as?: Tag; className?: string; delay?: number; immediate?: boolean; id?: string }) {
  const [ref, inView] = useInView<HTMLElement>(immediate);
  let italic = false, i = 0;
  const lines = text.split("\n");
  const kids = lines.map((line, li) => (
    <Fragment key={li}>
      {line.split(/\s+/).filter(Boolean).map((raw, wi) => {
        let w = raw;
        const opens = w.startsWith("*"); if (opens) { italic = true; w = w.slice(1); }
        const closes = w.endsWith("*"); if (closes) w = w.slice(0, -1);
        const it = italic; if (closes) italic = false;
        const n = i++;
        return (
          <Fragment key={wi}>
            <span className="w"><span style={{ ["--i" as string]: n }}>{it ? <em>{w}</em> : w}</span></span>{" "}
          </Fragment>
        );
      })}
      {li < lines.length - 1 && <br className="hidden md:block" />}
    </Fragment>
  ));
  return createElement(as, { ref, id, className: cn("split", inView && "in", className), style: { ["--d" as string]: `${delay}ms` } }, kids);
}

/** Block that fades and rises into place when it scrolls into view. */
export function Reveal({ as = "div", className, delay = 0, children, immediate = false, ...rest }: { as?: Tag; className?: string; delay?: number; children: React.ReactNode; immediate?: boolean } & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  const [ref, inView] = useInView<HTMLElement>(immediate);
  return createElement(as, { ref, ...rest, className: cn("rv", inView && "in", className), style: { ...(rest.style || {}), ["--d" as string]: `${delay}ms` } }, children);
}

/** A hairline that draws itself from left to right. */
export function Rule({ className, delay = 0 }: { className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} aria-hidden className={cn("h-px bg-line", className)}><div className={cn("rule-draw h-px bg-fg/35", inView && "in")} style={{ ["--d" as string]: `${delay}ms` }} /></div>;
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Pulls its child gently toward the pointer. Fine pointers only. */
export function Magnetic({ children, strength = 0.28, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || reduced() || !finePointer()) return;
    let raf = 0, tx = 0, ty = 0;
    const set = () => { el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`; raf = 0; };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * strength; ty = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transition = "transform .25s cubic-bezier(.16,1,.3,1)";
      if (!raf) raf = requestAnimationFrame(set);
    };
    const leave = () => { tx = 0; ty = 0; el.style.transition = "transform .9s cubic-bezier(.16,1,.3,1)"; if (!raf) raf = requestAnimationFrame(set); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, [strength]);
  return <span ref={ref} className={cn("inline-flex will-change-transform", className)}>{children}</span>;
}

/** Moves its child at a fraction of scroll speed. speed 0.1 = 10% slower than the page. */
export function Parallax({ children, speed = 0.12, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || reduced()) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [speed]);
  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
}

/** Thin brass line at the very top of the page that fills as you read. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0; const el = ref.current; if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"><div ref={ref} className="h-full origin-left bg-brass" style={{ transform: "scaleX(0)" }} /></div>;
}
