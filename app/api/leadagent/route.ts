import { NextResponse } from "next/server";
import { buildContactPayload, forwardLeadToN8n, getWebhookUrl } from "@/lib/leadagent";
import { contactRequestSchema, demoRequestSchema } from "@/lib/validation";

export async function GET() {
  let contactWebhookInfo: { mode: string; source: string } | null = null;
  let demoWebhookInfo: { mode: string; source: string } | null = null;

  try {
    const { mode, source } = getWebhookUrl("contact");
    contactWebhookInfo = { mode, source };
  } catch {
    contactWebhookInfo = null;
  }

  try {
    const { mode, source } = getWebhookUrl("demo");
    demoWebhookInfo = { mode, source };
  } catch {
    demoWebhookInfo = null;
  }

  return NextResponse.json({
    status: "ok",
    service: "leadagent",
    contact_webhook_mode: contactWebhookInfo?.mode ?? "not_configured",
    contact_webhook_source: contactWebhookInfo?.source ?? "not_configured",
    contact_webhook_configured: Boolean(contactWebhookInfo),
    demo_webhook_mode: demoWebhookInfo?.mode ?? "not_configured",
    demo_webhook_source: demoWebhookInfo?.source ?? "not_configured",
    demo_webhook_configured: Boolean(demoWebhookInfo),
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please submit valid JSON." },
      { status: 400 },
    );
  }

  const maybeFormType =
    typeof body === "object" && body !== null && "form_type" in body
      ? (body as { form_type?: unknown }).form_type
      : undefined;

  const contactParsed =
    maybeFormType === "contact" ? contactRequestSchema.safeParse(body) : null;
  const demoParsed =
    maybeFormType !== "contact" ? demoRequestSchema.safeParse(body) : null;

  if (contactParsed && !contactParsed.success) {
    return validationError(contactParsed.error.issues);
  }

  if (demoParsed && !demoParsed.success) {
    return validationError(demoParsed.error.issues);
  }

  const payload = contactParsed
    ? buildContactPayload(contactParsed.data)
    : demoParsed?.data;
  const purpose = contactParsed ? "contact" : "demo";

  if (!payload) {
    return validationError([
      { path: ["form_type"], message: "Invalid form submission." },
    ]);
  }

  try {
    const result = await forwardLeadToN8n(payload, purpose);

    if (!result.ok) {
      return NextResponse.json(
        {
          message:
            "LeadAgent could not process this request right now. Please try again shortly.",
          status: "upstream_error",
          upstream_status: result.status,
        },
        { status: 502 },
      );
    }

    if (purpose === "demo" && isEmptyObject(result.body)) {
      return NextResponse.json(buildDemoFallbackResult(payload));
    }

    return NextResponse.json(result.body);
  } catch {
    return NextResponse.json(
      {
        message:
          "LeadAgent could not process this request right now. Please try again shortly.",
        status: "server_error",
      },
      { status: 500 },
    );
  }
}

function isEmptyObject(value: unknown) {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length === 0
  );
}

function buildDemoFallbackResult(payload: unknown) {
  const lead =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : {};
  const message = String(lead.lead_message || "").toLowerCase();
  const urgentWords = [
    "pain",
    "toothache",
    "swelling",
    "bleeding",
    "urgent",
    "emergency",
    "douleur",
    "mal aux dents",
    "وجع",
    "ألم",
    "الم",
  ];
  const isUrgent = urgentWords.some((word) => message.includes(word));
  const leadName = String(lead.lead_name || "there");
  const businessName = String(lead.business_name || "the clinic");
  const bookingLink = String(lead.booking_link || "");

  return {
    success: true,
    lead_id: "",
    lead_score: isUrgent ? "hot" : "warm",
    suggested_reply: isUrgent
      ? `Hi ${leadName}, sorry to hear you are in pain. Please contact ${businessName} directly as soon as possible so the team can guide you.`
      : `Hi ${leadName}, thanks for contacting ${businessName}. We received your request and will follow up shortly with the right details.${bookingLink ? ` You can book here: ${bookingLink}` : ""}`,
    next_action: isUrgent ? "manual_review" : "book_call",
    customer_email_status: "demo_mode_simulated_customer_reply",
    owner_notification_status: "demo_mode_simulated_owner_notification",
    status: "complete",
    demo_mode: true,
  };
}

function validationError(issues: Array<{ path: PropertyKey[]; message: string }>) {
  return NextResponse.json(
    {
      message: "Please fill in all required fields correctly.",
      issues: issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    },
    { status: 400 },
  );
}
