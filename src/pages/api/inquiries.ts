import type { APIRoute } from "astro";
import { items } from "@wix/data";
import { auth } from "@wix/essentials";
import { bookingSchema, contactSchema } from "@/lib/inquiry-schema";

const FAILED = {
  ok: false,
  error: "We could not save your request. Please try again or contact us by phone or WhatsApp.",
};

const insertElevated = auth.elevate(items.insert);

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { type?: string; data?: unknown };

    if (body.type === "booking") {
      const data = bookingSchema.parse(body.data);
      if (data.website) {
        return Response.json({ ok: true });
      }
      await insertElevated("BookingRequests", {
        kind: data.kind,
        service: data.service,
        travelDate: data.travelDate ?? "",
        adults: data.adults,
        children: data.children,
        pickupLocation: data.pickup ?? "",
        dropoffLocation: data.dropoff ?? "",
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country ?? "",
        message: data.message ?? "",
        details: data.details ? JSON.stringify(data.details) : "",
      });
      return Response.json({ ok: true });
    }

    if (body.type === "contact") {
      const data = contactSchema.parse(body.data);
      if (data.website) {
        return Response.json({ ok: true });
      }
      await insertElevated("ContactSubmissions", {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone ?? "",
        subject: data.subject ?? "",
        message: data.message,
      });
      return Response.json({ ok: true });
    }

    return Response.json(FAILED, { status: 400 });
  } catch (err) {
    console.error("Wix CMS inquiry error", err);
    return Response.json(FAILED, { status: 500 });
  }
};
