import { useCopy, useLocale } from "@/lib/i18n/react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/lib/inquiries.functions";
import { bookingSchema, fieldErrors, type FieldError, type BookingInput } from "@/lib/inquiry-schema";
import { Field, FormError, FormSuccess, Honeypot, inputClass, todayIso, useInquiry } from "./form-kit";
import { Stepper } from "./Stepper";

/** The short "Book now" form from the original service pages. */
export function QuickBookForm({ service }: { service: string }) {
  const copy = useCopy();
  const locale = useLocale();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [date, setDate] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const inquiry = useInquiry<BookingInput>(submitBooking);

  if (inquiry.done) {
    return (
      <FormSuccess title={copy("Your request has been sent")}>
        <p>{copy("Thank you,")}{" "}{fullName.trim()}{copy(". This is a booking request, not a confirmed reservation — our team will contact you to confirm the details.")}</p>
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const parsed = bookingSchema.safeParse({
          kind: "service",
          service,
          ...(date ? { travelDate: date } : {}),
          adults,
          children,
          fullName,
          email,
          phone,
          ...(website ? { website } : {}),
        });
        const errs = parsed.success ? {} : fieldErrors(parsed.error);
        if (!date) errs["travelDate"] = "Please choose a date";
        setErrors(errs);
        if (parsed.success && Object.keys(errs).length === 0) inquiry.submit(parsed.data);
      }}
      className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-2"
    >
      <h2 className="text-2xl font-semibold sm:col-span-2">{copy("Book now")}</h2>
      <Honeypot value={website} onChange={setWebsite} />
      <Field label={"Name"} required error={errors["fullName"]} className="sm:col-span-2">
        {(p) => <input {...p} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} className={inputClass} />}
      </Field>
      <Field label={"Email"} required error={errors["email"]}>
        {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} className={inputClass} />}
      </Field>
      <Field label={"Phone"} required error={errors["phone"]}>
        {(p) => <input {...p} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} className={inputClass} />}
      </Field>
      <Field label={"Adults"} required>
        {(p) => <Stepper id={p.id} value={adults} min={1} onChange={setAdults} label={copy("adults")} />}
      </Field>
      <Field label={"Children"}>
        {(p) => <Stepper id={p.id} value={children} min={0} onChange={setChildren} label={copy("children")} />}
      </Field>
      <Field label={"Check in"} required error={errors["travelDate"]} className="sm:col-span-2">
        {(p) => <input {...p} type="date" lang={locale} min={todayIso()} value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />}
      </Field>
      <div className="space-y-3 sm:col-span-2">
        <FormError message={inquiry.error} />
        <Button type="submit" size="xl" className="w-full" disabled={inquiry.pending}>
          {inquiry.pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {inquiry.pending ? copy("Sending…") : copy("Send")}
        </Button>
      </div>
    </form>
  );
}
