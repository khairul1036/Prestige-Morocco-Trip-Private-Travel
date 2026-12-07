import { z } from "zod";
import type { Copy } from "./i18n/messages";

const optionalText = (max: number) => z.string().trim().max(max).optional();

/** True when the yyyy-mm-dd date is today or later (one day of slack for time zones). */
export function isUpcomingDate(value: string, now: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return false;
  const floor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1));
  return date.getTime() >= floor.getTime();
}

const person = {
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
};

const phone = z
  .string()
  .trim()
  .regex(/^[+()\d][\d\s().-]{5,29}$/, "Please enter a valid phone number");

export const bookingSchema = z.object({
  kind: z.enum(["tour", "day-trip", "transfer", "service"]),
  service: z.string().trim().min(1, "Please choose a tour or service").max(200),
  travelDate: z
    .string()
    .refine((v) => isUpcomingDate(v), "Please choose a date from today onwards")
    .optional(),
  adults: z.number().int().min(1, "At least one adult is required").max(50),
  children: z.number().int().min(0).max(50),
  pickup: optionalText(200),
  dropoff: optionalText(200),
  ...person,
  phone,
  country: optionalText(80),
  message: optionalText(2000),
  details: z.record(z.string().max(40), z.string().max(200)).optional(),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  ...person,
  phone: phone.optional(),
  subject: optionalText(150),
  message: z.string().trim().min(5, "Please write your message").max(3000),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Field name -> first error message, for showing next to inputs. */
export function fieldErrors(error: z.ZodError, copy?: Copy): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (key in out) continue;
    if (copy && issue.code === "too_big" && issue.origin === "string") {
      out[key] = copy("Use no more than {{limit}} characters.", { limit: issue.maximum });
    } else if (copy && issue.code === "too_big" && issue.origin === "number") {
      out[key] = copy("Enter a number no greater than {{limit}}.", { limit: issue.maximum });
    } else {
      out[key] = copy ? copy(issue.message) : issue.message;
    }
  }
  return out;
}
