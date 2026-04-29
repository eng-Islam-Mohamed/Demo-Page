import { Check } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function Benefits({ t }: { t: Translation }) {
  return (
    <Section className="bg-slate-50/70">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {t.benefits.title}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {t.benefits.items.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Check className="h-4 w-4" />
              </span>
              <p className="font-medium leading-7 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
