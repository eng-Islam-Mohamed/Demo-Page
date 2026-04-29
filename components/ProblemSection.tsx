import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function ProblemSection({ t }: { t: Translation }) {
  return (
    <Section id="problem" className="bg-slate-50/70">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm ring-1 ring-slate-200">
            <AlertCircle className="h-5 w-5" />
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {t.problem.title}
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {t.problem.items.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <CheckCircle2 className="mb-4 h-5 w-5 text-blue-600" />
              <p className="text-base font-medium leading-7 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
