import { z } from "zod";

const requiredString = z.string().trim().min(1);
const emailString = z.string().trim().email();
const optionalString = z.string().trim().optional().default("");

export const leadPayloadSchema = z.object({
  demo_mode: z.boolean(),
  owner_email: z.string().trim().min(1),
  business_name: requiredString,
  business_niche: requiredString,
  services: requiredString,
  location: requiredString,
  opening_hours: requiredString,
  booking_link: z.string().trim(),
  lead_name: requiredString,
  lead_email: z.string().trim(),
  lead_phone: z.string().trim(),
  lead_message: requiredString,
  lead_source: requiredString,
});

export const demoRequestSchema = z
  .object({
    form_type: z.literal("demo").optional(),
    demo_mode: z.literal(true),
    owner_email: optionalString,
    business_name: requiredString,
    business_niche: optionalString,
    services: optionalString,
    location: optionalString,
    opening_hours: optionalString,
    booking_link: optionalString,
    lead_name: requiredString,
    lead_email: optionalString,
    lead_phone: optionalString,
    lead_message: requiredString,
    lead_source: optionalString,
  })
  .transform((value) => {
    const payload = { ...value };
    delete payload.form_type;

    return {
      ...payload,
      business_niche: payload.business_niche || "Dental clinic",
      opening_hours: payload.opening_hours || "Not provided",
      lead_source: payload.lead_source || "Landing page AI demo",
    };
  });

export const contactRequestSchema = z.object({
  form_type: z.literal("contact"),
  name: requiredString,
  clinicName: requiredString,
  email: emailString,
  phone: optionalString,
  location: optionalString,
  source: optionalString,
  message: requiredString,
});

export type LeadPayload = z.infer<typeof leadPayloadSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;
