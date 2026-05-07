import type { ContactRequest, LeadPayload } from "@/lib/validation";

type WebhookPurpose = "contact" | "demo";

const ACTIVE_N8N_BASE_URL = "https://benaboud-mohamed.app.n8n.cloud";
const LEGACY_N8N_BASE_URL = "https://eng-benaboud.app.n8n.cloud";

const DEFAULT_CONTACT_WEBHOOK_URL_TEST =
  `${ACTIVE_N8N_BASE_URL}/webhook-test/leadagent/dentist-demo`;
const DEFAULT_CONTACT_WEBHOOK_URL_PRODUCTION =
  `${ACTIVE_N8N_BASE_URL}/webhook/leadagent/dentist-demo`;
const DEFAULT_AI_DEMO_WEBHOOK_URL_TEST =
  `${ACTIVE_N8N_BASE_URL}/webhook-test/leadagent/new-lead`;
const DEFAULT_AI_DEMO_WEBHOOK_URL_PRODUCTION =
  `${ACTIVE_N8N_BASE_URL}/webhook/leadagent/new-lead`;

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

export function getWebhookUrl(purpose: WebhookPurpose = "contact") {
  const fallbackMode =
    process.env.VERCEL_ENV === "production" ? "production" : "test";
  const mode =
    process.env.N8N_WEBHOOK_MODE === "production" ||
    process.env.N8N_WEBHOOK_MODE === "test"
      ? process.env.N8N_WEBHOOK_MODE
      : fallbackMode;
  const explicitUrl =
    purpose === "demo"
      ? process.env.N8N_AI_DEMO_WEBHOOK_URL
      : process.env.N8N_DENTIST_DEMO_WEBHOOK_URL;
  const modeUrl =
    purpose === "demo"
      ? getAiDemoWebhookUrl(mode)
      : getContactWebhookUrl(mode);
  const url = normalizeWebhookUrl(explicitUrl || modeUrl);

  if (!url) {
    throw new Error("LeadAgent webhook URL is not configured.");
  }

  return {
    mode,
    purpose,
    source: explicitUrl ? getExplicitSourceName(purpose) : "mode_or_default",
    url,
  };
}

export async function forwardLeadToN8n(
  payload: LeadPayload,
  purpose: WebhookPurpose = "contact",
) {
  const { url } = getWebhookUrl(purpose);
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

function getContactWebhookUrl(mode: "test" | "production") {
  return mode === "production"
    ? process.env.N8N_WEBHOOK_URL_PRODUCTION ||
        DEFAULT_CONTACT_WEBHOOK_URL_PRODUCTION
    : process.env.N8N_WEBHOOK_URL_TEST || DEFAULT_CONTACT_WEBHOOK_URL_TEST;
}

function getAiDemoWebhookUrl(mode: "test" | "production") {
  return mode === "production"
    ? process.env.N8N_AI_DEMO_WEBHOOK_URL_PRODUCTION ||
        DEFAULT_AI_DEMO_WEBHOOK_URL_PRODUCTION
    : process.env.N8N_AI_DEMO_WEBHOOK_URL_TEST ||
        DEFAULT_AI_DEMO_WEBHOOK_URL_TEST;
}

function getExplicitSourceName(purpose: WebhookPurpose) {
  return purpose === "demo"
    ? "N8N_AI_DEMO_WEBHOOK_URL"
    : "N8N_DENTIST_DEMO_WEBHOOK_URL";
}

function normalizeWebhookUrl(url: string) {
  return url.replace(LEGACY_N8N_BASE_URL, ACTIVE_N8N_BASE_URL);
}
