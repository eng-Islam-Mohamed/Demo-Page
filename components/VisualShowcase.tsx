import Image from "next/image";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function VisualShowcase({ t }: { t: Translation }) {
  return (
    <Section className="pt-8">
      <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
        <div className="reveal-up">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
            {t.visuals.kicker}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {t.visuals.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{t.visuals.text}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-[0_22px_70px_rgba(15,23,42,0.10)] reveal-up [animation-delay:100ms]">
          <Image
            src="/images/leadagent-workflow.svg"
            alt={t.visuals.items[1].alt}
            width={1280}
            height={800}
            className="aspect-[16/9] w-full rounded-lg object-cover"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {t.visuals.items.map((item, index) => (
          <article
            key={item.title}
            className="premium-card image-lift reveal-up rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={1280}
              height={800}
              className="aspect-[16/10] w-full rounded-lg border border-slate-200 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
