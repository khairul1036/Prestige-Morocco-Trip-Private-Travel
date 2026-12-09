import { useCopy, useLocale } from "@/lib/i18n/react";
import { travelDateLabel } from "@/lib/i18n/locales";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/lib/inquiries.functions";
import { bookingSchema, fieldErrors, type FieldError, isUpcomingDate, type BookingInput } from "@/lib/inquiry-schema";
import { getServiceOption, groupedOptions, serviceLabel, SERVICE_OPTIONS, type ServiceOption } from "@/lib/booking-options";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Field, FormError, FormSuccess, Honeypot, inputClass, todayIso, useInquiry } from "./form-kit";
import { Stepper } from "./Stepper";
import { WhatsAppIcon } from "./icons";

const STEPS = ["Tour or service", "Travel details", "Your details", "Summary"] as const;

type Props = {
  /** Limit the list to one group, as on the original per-category reservation pages. */
  options?: ServiceOption[];
  initialService?: string | undefined;
  initialDate?: string | undefined;
  initialAdults?: number | undefined;
};

export function BookingWizard({ options = SERVICE_OPTIONS, initialService, initialDate, initialAdults }: Props) {
  const copy = useCopy();
  const locale = useLocale();
  const preset = options.find((o) => o.id === initialService);
  const [step, setStep] = useState(preset ? 1 : 0);
  const [serviceId, setServiceId] = useState(preset?.id ?? "");
  const [travelDate, setTravelDate] = useState(initialDate && isUpcomingDate(initialDate) ? initialDate : "");
  const [adults, setAdults] = useState(Math.min(50, Math.max(1, initialAdults ?? 2)));
  const [children, setChildren] = useState(0);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [requirements, setRequirements] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, FieldError>>({});

  const inquiry = useInquiry<BookingInput>(submitBooking);
  const option = getServiceOption(serviceId);
  const groups = useMemo(() => groupedOptions(options), [options]);
  const showDropoff = option?.kind === "transfer" || option?.kind === "service";

  function payload(): unknown {
    return {
      kind: option?.kind ?? "tour",
      service: option?.label ?? "",
      ...(travelDate ? { travelDate } : {}),
      adults,
      children,
      ...(pickup.trim() ? { pickup } : {}),
      ...(dropoff.trim() ? { dropoff } : {}),
      fullName,
      email,
      phone,
      ...(country.trim() ? { country } : {}),
      ...(message.trim() ? { message } : {}),
      ...(requirements.trim() ? { details: { requirements: requirements.trim().slice(0, 200) } } : {}),
      ...(website ? { website } : {}),
    };
  }

  const STEP_FIELDS: string[][] = [["service"], ["travelDate", "adults", "children", "pickup", "dropoff", "details"], ["fullName", "email", "phone", "country", "message"]];

  function validate(upTo: number): boolean {
    const extra: Record<string, string> = {};
    if (upTo >= 1 && !travelDate) extra["travelDate"] = "Please choose your preferred travel date";
    const parsed = bookingSchema.safeParse(payload());
    const all = { ...(parsed.success ? {} : fieldErrors(parsed.error)), ...extra };
    const relevant = STEP_FIELDS.slice(0, upTo + 1).flat();
    const shown = Object.fromEntries(Object.entries(all).filter(([k]) => relevant.includes(k)));
    setErrors(shown);
    return Object.keys(shown).length === 0;
  }

  function next() {
    if (validate(step)) setStep((s) => Math.min(3, s + 1));
  }

  function submit() {
    if (!validate(2)) return;
    const parsed = bookingSchema.safeParse(payload());
    if (parsed.success) inquiry.submit(parsed.data);
  }

  if (inquiry.done) {
    return (
      <FormSuccess title={copy("Your booking request has been sent")}>
        <p>{copy("Thank you,")}{" "}{fullName.trim()}{copy(". We have received your request for")}{" "}
          <strong className="text-foreground">{serviceLabel(option, copy)}</strong>{copy(". This is a booking request, not a confirmed reservation — our team will contact you to confirm the details.")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="secondary" size="lg">
            <Link to="/tours-and-trips">{copy("Explore more tours")}</Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <a href={whatsappLink(serviceLabel(option, copy), copy)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />{" "}{copy("WhatsApp us")}</a>
          </Button>
        </div>
      </FormSuccess>
    );
  }

  const summary: [string, string][] = [
    ["Tour or service", serviceLabel(option, copy) ?? "—"],
    ["Price", copy(option?.price ?? "On request — we will send you a quote")],
    ["Travel date", travelDateLabel(travelDate, locale) || "—"],
    ["Travelers", `${copy(adults === 1 ? "{{count}} adult" : "{{count}} adults", { count: adults })}${children ? ", " + copy(children === 1 ? "{{count}} child" : "{{count}} children", { count: children }) : ""}`],
    ...(pickup.trim() ? ([["Pickup location", pickup]] as [string, string][]) : []),
    ...(dropoff.trim() ? ([["Drop-off location", dropoff]] as [string, string][]) : []),
    ...(requirements.trim() ? ([["Additional requirements", requirements]] as [string, string][]) : []),
    ["Full name", fullName],
    ["Email", email],
    ["Phone", phone],
    ...(country.trim() ? ([["Country", country]] as [string, string][]) : []),
    ...(message.trim() ? ([["Message", message]] as [string, string][]) : []),
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card sm:p-8">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label={copy("Booking steps")}>
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className="flex min-w-0 flex-col items-center gap-2 text-center">
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full border-2 text-sm font-semibold",
                i < step && "border-primary bg-primary text-primary-foreground",
                i === step && "border-secondary bg-secondary text-secondary-foreground",
                i > step && "border-border text-muted-foreground",
              )}
            >
              {i < step ? <Check className="size-4" aria-hidden="true" /> : i + 1}
            </span>
            <span className={cn("w-full wrap-break-word text-xs sm:text-sm", i === step ? "font-semibold" : "text-muted-foreground")}>
              {copy(label)}
            </span>
          </li>
        ))}
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 3) next();
          else submit();
        }}
        className="space-y-5"
      >
        <Honeypot value={website} onChange={setWebsite} />

        {step === 0 && (
          <Field label={"Select a tour or service"} required error={errors["service"]}>
            {(p) => (
              <select {...p} value={serviceId} onChange={(e) => setServiceId(e.target.value)} className={inputClass}>
                <option value="">{copy("Choose…")}</option>
                {groups.map(([group, opts]) => (
                  <optgroup key={group} label={copy(group)}>
                    {opts.map((o) => (
                      <option key={o.id} value={o.id}>
                        {serviceLabel(o, copy)}
                        {o.price ? ` - ${copy(o.price)}` : ""}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            )}
          </Field>
        )}

        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <p className="rounded-md bg-muted p-3 sm:col-span-2">
              <span className="text-muted-foreground">{copy("Selected:")}{" "}</span>
              <strong>{serviceLabel(option, copy)}</strong>
            </p>
            <Field label={"Preferred travel date"} required error={errors["travelDate"]} className="sm:col-span-2">
              {(p) => (
                <input {...p} type="date" lang={locale} min={todayIso()} value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className={inputClass} />
              )}
            </Field>
            <Field label={"Adults"} required error={errors["adults"]}>
              {(p) => <Stepper id={p.id} value={adults} min={1} onChange={setAdults} label={copy("adults")} />}
            </Field>
            <Field label={"Children"} error={errors["children"]}>
              {(p) => <Stepper id={p.id} value={children} min={0} onChange={setChildren} label={copy("children")} />}
            </Field>
            <Field label={"Pickup location"} error={errors["pickup"]} className={showDropoff ? "" : "sm:col-span-2"}>
              {(p) => (
                <input {...p} value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder={copy("Hotel, riad, airport…")} maxLength={200} className={inputClass} />
              )}
            </Field>
            {showDropoff && (
              <Field label={"Drop-off location"} error={errors["dropoff"]}>
                {(p) => <input {...p} value={dropoff} onChange={(e) => setDropoff(e.target.value)} maxLength={200} className={inputClass} />}
              </Field>
            )}
            <Field label={"Additional requirements"} className="sm:col-span-2">
              {(p) => (
                <textarea {...p} value={requirements} onChange={(e) => setRequirements(e.target.value)} rows={3} maxLength={200} className={cn(inputClass, "h-auto py-3")} />
              )}
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={"Full name"} required error={errors["fullName"]}>
              {(p) => <input {...p} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} className={inputClass} />}
            </Field>
            <Field label={"Email address"} required error={errors["email"]}>
              {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} className={inputClass} />}
            </Field>
            <Field label={"Phone number"} required error={errors["phone"]}>
              {(p) => <input {...p} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} className={inputClass} />}
            </Field>
            <Field label={"Country"} error={errors["country"]}>
              {(p) => <input {...p} autoComplete="country-name" value={country} onChange={(e) => setCountry(e.target.value)} maxLength={80} className={inputClass} />}
            </Field>
            <Field label={"Additional message"} error={errors["message"]} className="sm:col-span-2">
              {(p) => <textarea {...p} value={message} onChange={(e) => setMessage(e.target.value)} rows={4} maxLength={2000} className={cn(inputClass, "h-auto py-3")} />}
            </Field>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-xl font-semibold">{copy("Booking summary")}</h3>
            <dl className="mt-4 divide-y divide-border rounded-md border border-border">
              {summary.map(([k, v]) => (
                <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-muted-foreground">{copy(k)}</dt>
                  <dd className="break-words font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">{copy("Sending this form creates a booking request, not a confirmed reservation. No payment is taken online.")}</p>
          </div>
        )}

        <FormError message={inquiry.error} />

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <Button type="button" variant="outline" size="xl" onClick={() => setStep((s) => s - 1)} disabled={inquiry.pending}>{copy("Back")}</Button>
          ) : (
            <span />
          )}
          <Button type="submit" size="xl" disabled={inquiry.pending}>
            {inquiry.pending && <Loader2 className="animate-spin" aria-hidden="true" />}
            {step < 3 ? copy("Continue") : inquiry.pending ? copy("Sending…") : copy("Send booking request")}
          </Button>
        </div>
      </form>

      <p className="mt-6 border-t border-border pt-5 text-center text-muted-foreground">{copy("Prefer to talk? Call")}{" "}
        <a href={SITE.phoneHref} className="font-medium text-foreground underline-offset-4 hover:underline">
          {SITE.phoneDisplay}
        </a>
      </p>
    </div>
  );
}
