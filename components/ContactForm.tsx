"use client";

import { Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { InputField, SelectField, TextAreaField } from "@/components/FormFields";
import { Section } from "@/components/Section";
import type { Translation } from "@/lib/translations";

type ContactFormState = {
  name: string;
  clinicName: string;
  email: string;
  phone: string;
  location: string;
  source: string;
  message: string;
};

const defaults: ContactFormState = {
  name: "",
  clinicName: "",
  email: "",
  phone: "",
  location: "",
  source: "Website",
  message: "",
};

export function ContactForm({ t }: { t: Translation }) {
  const [form, setForm] = useState<ContactFormState>(() => ({
    ...defaults,
    source: t.contact.sources[0],
  }));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function update<K extends keyof ContactFormState>(
    key: K,
    value: ContactFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/leadagent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "contact",
          ...form,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(typeof data.message === "string" ? data.message : t.contact.error);
      }

      setSuccess(t.contact.success);
      setForm({ ...defaults, source: t.contact.sources[0] });
    } catch (caught) {
      setError(getContactErrorMessage(caught, t.contact.error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
            {t.contact.kicker}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            {t.contact.description}
          </p>
        </div>

        <form
          className="grid gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] sm:grid-cols-2 sm:p-7"
          onSubmit={onSubmit}
        >
          <InputField label={t.contact.fields.name} id="contact-name" value={form.name} onChange={(event) => update("name", event.target.value)} disabled={isSubmitting} required />
          <InputField label={t.contact.fields.clinicName} id="contact-clinic" value={form.clinicName} onChange={(event) => update("clinicName", event.target.value)} disabled={isSubmitting} required />
          <InputField label={t.contact.fields.email} id="contact-email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} disabled={isSubmitting} required />
          <InputField label={t.contact.fields.phone} id="contact-phone" value={form.phone} onChange={(event) => update("phone", event.target.value)} disabled={isSubmitting} />
          <InputField label={t.contact.fields.location} id="contact-location" value={form.location} onChange={(event) => update("location", event.target.value)} disabled={isSubmitting} />
          <SelectField label={t.contact.fields.source} id="contact-source" value={form.source} onChange={(event) => update("source", event.target.value)} disabled={isSubmitting} options={t.contact.sources} />
          <TextAreaField label={t.contact.fields.message} id="contact-message" value={form.message} onChange={(event) => update("message", event.target.value)} disabled={isSubmitting} required className="sm:col-span-2" />

          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t.contact.sending}
                </>
              ) : (
                t.contact.submit
              )}
            </Button>
          </div>

          {success ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium leading-6 text-emerald-700 sm:col-span-2">
              {success}
            </div>
          ) : null}
          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-6 text-red-700 sm:col-span-2">
              {error}
            </div>
          ) : null}
        </form>
      </div>
    </Section>
  );
}

function getContactErrorMessage(caught: unknown, fallback: string) {
  if (!(caught instanceof Error)) {
    return fallback;
  }

  if (caught.message === "Failed to fetch" || caught.name === "TypeError") {
    return fallback;
  }

  return caught.message || fallback;
}
