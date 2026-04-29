import { ClipboardCheck, Mail, MousePointer2, RefreshCw } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

const icons = [MousePointer2, ClipboardCheck, Mail, RefreshCw];

export function HowItWorks({ t }: { t: Translation }) {
  return (
    <Section id="how-it-works">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {t.how.title}
        </h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {t.how.steps.map((step, index) => {
          const Icon = icons[index];
          return (
            <article
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-sm font-semibold text-slate-300">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
