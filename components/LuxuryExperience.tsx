import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function LuxuryExperience({ t }: { t: Translation }) {
  return (
    <Section className="py-12 sm:py-16">
      <div className="luxury-shell reveal-up">
        <div className="luxury-grid" />
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
          <div className="relative z-10 flex flex-col justify-between gap-8">
            <div>
              <p className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-sm font-bold uppercase tracking-[0.18em] text-blue-100">
                <Sparkles className="h-4 w-4" />
                {t.luxury.kicker}
              </p>
              <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {t.luxury.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100/86">
                {t.luxury.text}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {t.luxury.metrics.map(([label, value]) => (
                <div key={label} className="metric-glass rounded-xl p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-100/62">
                    {label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="luxury-console">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-blue-100/76">
                  LeadAgent OS
                </span>
              </div>

              <div className="ai-input-shell">
                <div className="min-h-24 flex-1 text-sm leading-6 text-slate-700">
                  {t.luxury.inputPlaceholder}
                </div>
                <button className="mini-prism-button focus-ring" type="button">
                  {t.luxury.send}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <div className="signal-rail">
                  <span className="signal-pulse" />
                  {t.luxury.rail.map((item) => (
                    <div key={item} className="signal-step">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-950">{t.luxury.note}</p>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.85)]" />
                </div>
                <div className="bar-stage" aria-hidden="true">
                  <span style={{ height: "38%" }} />
                  <span style={{ height: "64%" }} />
                  <span style={{ height: "88%" }} />
                  <span style={{ height: "54%" }} />
                  <span style={{ height: "74%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
