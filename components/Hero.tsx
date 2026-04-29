import { ArrowUpRight, CalendarCheck, MessageSquareText, Sparkles } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/Button";
import type { Translation } from "@/lib/translations";

type HeroProps = {
  t: Translation;
};

export function Hero({ t }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_76%)]" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="reveal-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
            <Sparkles className="h-4 w-4" />
            {t.hero.badge}
          </div>
          <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            {t.hero.subheadline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" className="sm:min-w-44" showArrow>
              {t.cta.book}
            </Button>
            <Button href="#demo" variant="secondary" className="sm:min-w-44">
              {t.cta.test}
            </Button>
          </div>
          <p className="mt-5 text-sm font-medium text-slate-500">
            {t.hero.microcopy}
          </p>
        </div>

        <div className="relative reveal-up [animation-delay:120ms]">
          <div className="premium-card float-soft rounded-xl border border-slate-200 bg-white p-3 shadow-[0_28px_90px_rgba(15,23,42,0.14)]">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <Image
                src="/images/leadagent-dashboard.svg"
                alt="LeadAgent dashboard interface preview"
                width={1280}
                height={800}
                priority
                className="mb-4 aspect-[16/10] w-full rounded-lg border border-slate-200 object-cover shadow-sm"
              />
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {t.hero.preview.eyebrow}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">
                    {t.hero.preview.lead}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <MessageSquareText className="h-5 w-5" />
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm leading-6 text-slate-700">
                  &ldquo;{t.hero.preview.message}&rdquo;
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <PreviewStat label={t.hero.preview.score} value={t.hero.preview.hot} tone="hot" />
                <PreviewStat label={t.hero.preview.service} value={t.hero.preview.serviceValue} />
              </div>

              <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <CalendarCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-950">
                      {t.hero.preview.action}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-blue-800">
                      {t.hero.preview.actionValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -end-3 hidden rounded-lg border border-slate-200 bg-white p-3 shadow-lg sm:block">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <ArrowUpRight className="h-4 w-4 text-blue-600" />
              {t.hero.floating}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "hot";
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-base font-semibold text-slate-950">
        <span
          className={
            tone === "hot"
              ? "rounded-full bg-emerald-50 px-2.5 py-1 text-sm text-emerald-700"
              : ""
          }
        >
          {value}
        </span>
      </p>
    </div>
  );
}
