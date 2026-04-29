"use client";

import { Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { InputField, TextAreaField } from "@/components/FormFields";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

type DemoFormState = {
  clinicName: string;
  ownerEmail: string;
  location: string;
  services: string;
  bookingLink: string;
  leadName: string;
  leadEmail: string;
  leadPhone: string;
  leadMessage: string;
};

type DemoResult = {
  lead_id?: string;
  lead_score?: string;
  suggested_reply?: string;
  next_action?: string;
  status?: string;
  demo_mode?: boolean;
  [key: string]: unknown;
};

const defaults: DemoFormState = {
  clinicName: "Bright Smile Dental Clinic",
  ownerEmail: "owner@example.com",
  location: "Algiers",
  services: "Teeth whitening, dental implants, braces, dental cleaning",
  bookingLink: "https://calendly.com/example",
  leadName: "Sarah",
  leadEmail: "sarah@example.com",
  leadPhone: "+213000000000",
  leadMessage:
    "Hi, I want to know the price for teeth whitening. Do you have availability this week?",
};

export function DemoForm({ t }: { t: Translation }) {
  const [form, setForm] = useState(defaults);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DemoResult | null>(null);

  function update<K extends keyof DemoFormState>(key: K, value: DemoFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/leadagent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "demo",
          demo_mode: true,
          owner_email: form.ownerEmail,
          business_name: form.clinicName,
          business_niche: "Dental clinic",
          services: form.services,
          location: form.location,
          opening_hours: "Not provided",
          booking_link: form.bookingLink,
          lead_name: form.leadName,
          lead_email: form.leadEmail,
          lead_phone: form.leadPhone,
          lead_message: form.leadMessage,
          lead_source: "Landing page AI demo",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(typeof data.message === "string" ? data.message : t.demo.error);
      }

      setResult(data);
    } catch (caught) {
      setError(getDemoErrorMessage(caught, t.demo.error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Section id="demo" className="bg-slate-50/70">
      <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
            {t.demo.kicker}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {t.demo.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{t.demo.description}</p>
        </div>

        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] sm:p-7">
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
            <InputField label={t.demo.fields.clinicName} id="demo-clinic" value={form.clinicName} onChange={(event) => update("clinicName", event.target.value)} disabled={isSubmitting} required />
            <InputField label={t.demo.fields.ownerEmail} id="demo-owner-email" type="email" value={form.ownerEmail} onChange={(event) => update("ownerEmail", event.target.value)} disabled={isSubmitting} required />
            <InputField label={t.demo.fields.location} id="demo-location" value={form.location} onChange={(event) => update("location", event.target.value)} disabled={isSubmitting} required />
            <InputField label={t.demo.fields.bookingLink} id="demo-booking" type="url" value={form.bookingLink} onChange={(event) => update("bookingLink", event.target.value)} disabled={isSubmitting} />
            <TextAreaField label={t.demo.fields.services} id="demo-services" value={form.services} onChange={(event) => update("services", event.target.value)} disabled={isSubmitting} required className="sm:col-span-2" />
            <InputField label={t.demo.fields.leadName} id="demo-lead-name" value={form.leadName} onChange={(event) => update("leadName", event.target.value)} disabled={isSubmitting} required />
            <InputField label={t.demo.fields.leadEmail} id="demo-lead-email" type="email" value={form.leadEmail} onChange={(event) => update("leadEmail", event.target.value)} disabled={isSubmitting} />
            <InputField label={t.demo.fields.leadPhone} id="demo-lead-phone" value={form.leadPhone} onChange={(event) => update("leadPhone", event.target.value)} disabled={isSubmitting} />
            <TextAreaField label={t.demo.fields.leadMessage} id="demo-lead-message" value={form.leadMessage} onChange={(event) => update("leadMessage", event.target.value)} disabled={isSubmitting} required className="sm:col-span-2" />

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.demo.running}
                  </>
                ) : (
                  t.demo.run
                )}
              </Button>
              {error ? (
                <Button type="button" variant="secondary" onClick={() => setError("")}>
                  {t.cta.tryAgain}
                </Button>
              ) : null}
            </div>
          </form>

          {isSubmitting ? <DemoSkeleton /> : null}
          {error ? (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-6 text-red-700">
              {error}
            </div>
          ) : null}
          {result ? <DemoResultCard t={t} result={result} /> : null}
        </div>
      </div>
    </Section>
  );
}

function getDemoErrorMessage(caught: unknown, fallback: string) {
  if (!(caught instanceof Error)) {
    return fallback;
  }

  if (caught.message === "Failed to fetch" || caught.name === "TypeError") {
    return fallback;
  }

  return caught.message || fallback;
}

function DemoSkeleton() {
  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
      <div className="mt-4 h-20 animate-pulse rounded-xl bg-slate-200" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="h-16 animate-pulse rounded-xl bg-slate-200" />
        <div className="h-16 animate-pulse rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

function DemoResultCard({ t, result }: { t: Translation; result: DemoResult }) {
  return (
    <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/80 p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
            {t.demo.resultTitle}
          </p>
          <p className="mt-3 text-base leading-7 text-slate-800">
            {String(result.suggested_reply || t.demo.noReply)}
          </p>
        </div>
        {result.lead_id ? (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
            {String(result.lead_id)}
          </span>
        ) : null}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <ResultMetric label={t.demo.leadScore} value={String(result.lead_score || t.demo.notReturned)} />
        <ResultMetric label={t.demo.nextAction} value={String(result.next_action || t.demo.notReturned)} />
        <ResultMetric label={t.demo.status} value={String(result.status || t.demo.complete)} />
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slate-600">
          {t.demo.demoMode}: {String(result.demo_mode ?? true)}
        </p>
        <Button href="#contact" showArrow>
          {t.cta.book}
        </Button>
      </div>
    </div>
  );
}

function ResultMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{value}</p>
    </div>
  );
}
