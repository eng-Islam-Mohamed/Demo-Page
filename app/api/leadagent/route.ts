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
