import type { z } from "zod";
import { bookingSchema, contactSchema } from "./inquiry-schema";

type Result = { ok: true } | { ok: false; error: string };
const FAILED: Result = {
  ok: false,
  error: "We could not save your request. Please try again or contact us by phone or WhatsApp.",
};

async function postInquiry(type: "booking" | "contact", data: unknown): Promise<Result> {
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data }),
    });
    const json = (await res.json()) as Result;
    return json;
  } catch {
    return FAILED;
  }
}

export async function submitBooking({
  data,
}: {
  data: z.input<typeof bookingSchema>;
}): Promise<Result> {
  const parsed = bookingSchema.parse(data);
  if (parsed.website) return { ok: true };
  return postInquiry("booking", parsed);
}

export async function submitContact({
  data,
}: {
  data: z.input<typeof contactSchema>;
}): Promise<Result> {
  const parsed = contactSchema.parse(data);
  if (parsed.website) return { ok: true };
  return postInquiry("contact", parsed);
}
