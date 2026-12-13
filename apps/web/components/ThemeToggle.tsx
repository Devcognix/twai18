"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button type="button" onClick={toggle} className={`group relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-line text-fg transition-colors duration-300 hover:border-fg/50 ${className}`}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title="Light or dark">
      <Sun size={16} strokeWidth={1.6} className={`absolute transition-all duration-700 ease-out ${theme === "dark" ? "rotate-0 opacity-100" : "-rotate-90 scale-50 opacity-0"}`} />
      <Moon size={16} strokeWidth={1.6} className={`absolute transition-all duration-700 ease-out ${theme === "dark" ? "rotate-90 scale-50 opacity-0" : "rotate-0 opacity-100"}`} />
    </button>
  );
}
