import type { z } from "zod";
import type { Copy } from "./i18n/messages";

/** True when the yyyy-mm-dd date is today or later (one day of slack for time zones). */
export function isUpcomingDate(value: string, now: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return false;
  const floor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1));
  return date.getTime() >= floor.getTime();
}

export type FieldError = string | ((copy: Copy) => string);

export function fieldErrorLabel(error: FieldError, copy: Copy): string {
  return typeof error === "string" ? copy(error) : error(copy);
}

/** Keep validation messages translatable until the field is rendered. */
export function fieldErrors(error: z.ZodError): Record<string, FieldError> {
  const out: Record<string, FieldError> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (key in out) continue;
    if (issue.code === "too_big" && issue.origin === "string") {
      out[key] = (copy) => copy("Use no more than {{limit}} characters.", { limit: issue.maximum });
    } else if (issue.code === "too_big" && issue.origin === "number") {
      out[key] = (copy) => copy("Enter a number no greater than {{limit}}.", { limit: issue.maximum });
    } else {
      out[key] = issue.message;
    }
  }
  return out;
}
