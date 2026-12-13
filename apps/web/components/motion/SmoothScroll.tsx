"use client";
/* Lenis smooth scrolling on the marketing site. Off inside the app and admin (dense tables and inner scroll areas
   keep native scrolling), off for touch devices and when the visitor prefers reduced motion. */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScroll() {
  const pathname = usePathname() || "/";
  const off = pathname.startsWith("/app") || pathname.startsWith("/admin");
  useEffect(() => {
    if (off) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -80 }, prevent: (node) => !!node.closest?.("[data-lenis-prevent], .overflow-y-auto, .overflow-auto, dialog, [role=dialog]") });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, [off]);
  return null;
}
