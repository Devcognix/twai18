import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        raised: v("raised"),
        line: v("line"),
        fg: v("fg"),
        muted: v("muted"),
        subtle: v("subtle"),
        accent: v("accent"),
        accent2: v("accent-2"),
        up: v("up"),
        down: v("down"),
        warn: v("warn"),
        brass: v("brass"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-sans-ext)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["var(--font-display)", "Iowan Old Style", "Georgia", "serif"],
      },
      borderRadius: { md: "8px", lg: "10px", xl: "14px", "2xl": "18px", "3xl": "24px" },
      fontSize: {
        "display": ["clamp(2.1rem, 3.6vw, 3.1rem)", { lineHeight: "1.06", letterSpacing: "-0.022em" }],
        "hero": ["clamp(2.75rem, 7.4vw, 7.25rem)", { lineHeight: "0.98", letterSpacing: "-0.032em" }],
        "h2x": ["clamp(2rem, 4.2vw, 3.5rem)", { lineHeight: "1.04", letterSpacing: "-0.024em" }],
      },
      transitionTimingFunction: { out: "cubic-bezier(.16,1,.3,1)", "in-out-x": "cubic-bezier(.65,0,.35,1)" },
      boxShadow: {
        glass: "0 24px 60px -32px rgb(var(--shadow) / 0.45), 0 2px 6px -2px rgb(var(--shadow) / 0.08)",
        glow: "none",
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "pulse-dot": { "0%,100%": { opacity: "1", boxShadow: "0 0 0 0 rgb(var(--up) / 0.6)" }, "50%": { opacity: "0.7", boxShadow: "0 0 0 4px rgb(var(--up) / 0)" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        "border-spin": { to: { "--angle": "360deg" } },
        "page-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
        marquee: "marquee var(--marquee-duration, 60s) linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "fade-up": "fade-up .5s cubic-bezier(.22,1,.36,1) both",
        float: "float 6s ease-in-out infinite",
        "page-in": "page-in .7s cubic-bezier(.16,1,.3,1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
