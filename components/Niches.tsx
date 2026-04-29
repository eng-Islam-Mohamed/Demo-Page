import { Building2 } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function Niches({ t }: { t: Translation }) {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {t.niches.title}
        </h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.niches.items.map((item) => (
          <article
            key={item}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-blue-600">
              <Building2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-950">{item}</h3>
          </article>
        ))}
      </div>
    </Section>
  );
}
