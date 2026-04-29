"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export type ThemeMode = "light" | "dark";

type ThemeToggleProps = {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
  className?: string;
};

export function ThemeToggle({ theme, onChange, className }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={cn(
        "theme-toggle focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-slate-950",
        className,
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
      aria-pressed={isDark}
      suppressHydrationWarning
      onClick={() => onChange(isDark ? "light" : "dark")}
    >
      <span className="theme-toggle-orb">
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </span>
      <span className="hidden lg:inline">{isDark ? "Night" : "Day"}</span>
    </button>
  );
}
