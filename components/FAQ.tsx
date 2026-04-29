import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function FAQ({ t }: { t: Translation }) {
  return (
    <Section id="faq" className="bg-slate-50/70">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {t.faq.title}
        </h2>
        <div className="mt-10 divide-y divide-slate-200 rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group p-5 open:bg-slate-50/60 sm:p-6">
              <summary className="focus-ring cursor-pointer list-none rounded-md text-lg font-semibold text-slate-950">
                <span className="inline-flex w-full items-center justify-between gap-4">
                  {item.q}
                  <span className="text-blue-600 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
