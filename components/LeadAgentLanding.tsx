"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Benefits } from "@/components/Benefits";
import { ContactForm } from "@/components/ContactForm";
import { DemoForm } from "@/components/DemoForm";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LuxuryExperience } from "@/components/LuxuryExperience";
import { Niches } from "@/components/Niches";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { ThemeMode } from "@/components/ThemeToggle";
import { VisualShowcase } from "@/components/VisualShowcase";
import { Language, translations } from "@/lib/translations";

export function LeadAgentLanding() {
  const [lang, setLang] = useState<Language>("en");
  const theme = useThemeMode();
  const t = useMemo(() => translations[lang], [lang]);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [dir, lang]);

  return (
    <div dir={dir} className="min-h-screen overflow-hidden">
      <Header
        lang={lang}
        t={t}
        theme={theme}
        onLanguageChange={setLang}
        onThemeChange={setThemeMode}
      />
      <main>
        <Hero t={t} />
        <LuxuryExperience t={t} />
        <VisualShowcase t={t} />
        <ProblemSection t={t} />
        <SolutionSection t={t} />
        <HowItWorks t={t} />
        <DemoForm t={t} />
        <ContactForm key={lang} t={t} />
        <Benefits t={t} />
        <Niches t={t} />
        <FAQ t={t} />
        <FinalCTA t={t} />
      </main>
      <footer className="border-t border-slate-200 py-8">
        <div className="container-page flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>LeadAgent</p>
          <p>{t.hero.badge}</p>
        </div>
      </footer>
    </div>
  );
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("leadagent-theme-change", callback);
  return () => window.removeEventListener("leadagent-theme-change", callback);
}

function useThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => "light");
}

function setThemeMode(theme: ThemeMode) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
  window.localStorage.setItem("leadagent-theme", theme);
  window.dispatchEvent(new Event("leadagent-theme-change"));
}
