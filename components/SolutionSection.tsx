import { BellRing, MailCheck, Target } from "lucide-react";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

export function SolutionSection({ t }: { t: Translation }) {
  return (
    <Section>
      <div className="grid gap-10 rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)] sm:p-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
            LeadAgent
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {t.solution.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{t.solution.text}</p>
        </div>

        <div className="grid gap-3">
          <SolutionRow icon={<Target className="h-5 w-5" />} title={t.solution.rows[0][0]} text={t.solution.rows[0][1]} />
          <SolutionRow icon={<MailCheck className="h-5 w-5" />} title={t.solution.rows[1][0]} text={t.solution.rows[1][1]} />
          <SolutionRow icon={<BellRing className="h-5 w-5" />} title={t.solution.rows[2][0]} text={t.solution.rows[2][1]} />
        </div>
      </div>
    </Section>
  );
}

function SolutionRow({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-slate-950">{title}</p>
        <p className="text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );
}
