"use client";

import type { Language } from "@/lib/translations";
import { cn } from "@/lib/utils";

type LanguageToggleProps = {
  lang: Language;
  onChange: (lang: Language) => void;
};

export function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div
      aria-label="Language"
      className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1"
      role="group"
    >
      {(["en", "fr", "ar"] as const).map((item) => (
        <button
          key={item}
          type="button"
          className={cn(
            "focus-ring rounded-md px-3 py-1.5 text-sm font-semibold transition",
            lang === item
              ? "bg-white text-slate-950 shadow-sm"
              : "text-slate-500 hover:text-slate-900",
          )}
          onClick={() => onChange(item)}
          aria-pressed={lang === item}
        >
          {item === "en" ? "English" : item === "fr" ? "Français" : "العربية"}
        </button>
      ))}
    </div>
  );
}
