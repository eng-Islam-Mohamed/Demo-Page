import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function FinalCTA({ t }: { t: Translation }) {
  return (
    <Section className="pb-10">
      <div className="rounded-[1.5rem] border border-blue-100 bg-blue-600 px-6 py-12 text-center text-white shadow-[0_24px_70px_rgba(36,86,246,0.24)] sm:px-10">
        <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.final.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-blue-50">
          {t.final.text}
        </p>
        <div className="mt-8">
          <Button href="#contact" variant="secondary" showArrow>
            {t.cta.book}
          </Button>
        </div>
      </div>
    </Section>
  );
}
