"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/Button";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeMode, ThemeToggle } from "@/components/ThemeToggle";
import type { Language, Translation } from "@/lib/translations";
import { cn } from "@/lib/utils";

type HeaderProps = {
  lang: Language;
  t: Translation;
  theme: ThemeMode;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeMode) => void;
};

const navItems = [
  ["#problem", "problem"],
  ["#how-it-works", "how"],
  ["#demo", "demo"],
  ["#faq", "faq"],
] as const;

export function Header({
  lang,
  t,
  theme,
  onLanguageChange,
  onThemeChange,
}: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/88 backdrop-blur-xl">
      <div className="container-page flex min-h-20 items-center justify-between gap-4">
        <a
          href="#top"
          className="focus-ring rounded-md text-xl font-bold tracking-tight text-slate-950"
          aria-label="LeadAgent home"
          onClick={() => setOpen(false)}
        >
          LeadAgent
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map(([href, key]) => (
            <a
              key={href}
              className="focus-ring rounded-md text-sm font-semibold text-slate-600 transition hover:text-slate-950"
              href={href}
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle lang={lang} onChange={onLanguageChange} />
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <Button href="#contact">{t.cta.book}</Button>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-slate-200 bg-white px-4 pb-5 pt-2 md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="container-page flex flex-col gap-2" aria-label="Mobile navigation">
          {navItems.map(([href, key]) => (
            <a
              key={href}
              href={href}
              className="focus-ring rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              {t.nav[key]}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3">
            <LanguageToggle lang={lang} onChange={onLanguageChange} />
            <ThemeToggle theme={theme} onChange={onThemeChange} className="w-full justify-center" />
            <Button href="#contact" onClick={() => setOpen(false)}>
              {t.cta.book}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
