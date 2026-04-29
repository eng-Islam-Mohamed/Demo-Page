import type { ContactRequest, LeadPayload } from "@/lib/validation";

const DEFAULT_WEBHOOK_URL_TEST =
  "https://eng-benaboud.app.n8n.cloud/webhook-test/leadagent/dentist-demo";
const DEFAULT_WEBHOOK_URL_PRODUCTION =
  "https://eng-benaboud.app.n8n.cloud/webhook/leadagent/dentist-demo";

export function buildContactPayload(form: ContactRequest) {
  const leadMessage = `Clinic name: ${form.clinicName}. Location: ${form.location}. Current lead source: ${form.source}. Message: ${form.message}`;

  return {
    name: form.name,
    clinic_name: form.clinicName,
    clinicName: form.clinicName,
    work_email: form.email,
    workEmail: form.email,
    phone: form.phone,
    clinic_location: form.location,
    clinicLocation: form.location,
    current_lead_source: form.source,
    currentLeadSource: form.source,
    message: form.message,
    source: "LeadAgent landing page contact form",
    demo_mode: false,
    owner_email: process.env.LEADAGENT_OWNER_EMAIL || "your-email@example.com",
    business_name: "LeadAgent",
    business_niche: "AI lead follow-up service for dental clinics",
    services:
      "Free demo, AI lead follow-up setup, missed lead recovery, appointment booking automation",
    location: "Online",
    opening_hours: "Not provided",
    booking_link: "",
    lead_name: form.name,
    lead_email: form.email,
    lead_phone: form.phone,
    lead_message: leadMessage,
    lead_source: "Landing page contact form",
  };
}

export function getWebhookUrl() {
  const fallbackMode =
    process.env.VERCEL_ENV === "production" ? "production" : "test";
  const mode =
    process.env.N8N_WEBHOOK_MODE === "production" ||
    process.env.N8N_WEBHOOK_MODE === "test"
      ? process.env.N8N_WEBHOOK_MODE
      : fallbackMode;
  const explicitDentistWorkflowUrl = process.env.N8N_DENTIST_DEMO_WEBHOOK_URL;
  const url =
    explicitDentistWorkflowUrl ||
    (mode === "production"
      ? process.env.N8N_WEBHOOK_URL_PRODUCTION || DEFAULT_WEBHOOK_URL_PRODUCTION
      : process.env.N8N_WEBHOOK_URL_TEST || DEFAULT_WEBHOOK_URL_TEST);

  if (!url) {
    throw new Error("LeadAgent webhook URL is not configured.");
  }

  return {
    mode,
    source: explicitDentistWorkflowUrl
      ? "N8N_DENTIST_DEMO_WEBHOOK_URL"
      : "mode_or_default",
    url,
  };
}

export async function forwardLeadToN8n(payload: LeadPayload) {
  const { url } = getWebhookUrl();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") || "";
    const body = contentType.includes("application/json")
      ? await response.json().catch(() => ({}))
      : { status: await response.text().catch(() => "") };

    return {
      ok: response.ok,
      status: response.status,
      body,
    };
  } finally {
    clearTimeout(timeout);
  }
}
