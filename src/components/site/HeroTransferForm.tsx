import { useCopy, useLocale } from "@/lib/i18n/react";
import { travelDateLabel } from "@/lib/i18n/locales";
import { useId, useState } from "react";
import { CalendarDays, Car, CheckCircle2, Clock, Loader2, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fieldErrorLabel, fieldErrors, type FieldError, isUpcomingDate } from "@/lib/inquiry-validation";
import { VEHICLES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Honeypot, todayIso } from "./form-kit";

const PICKUP_SUGGESTIONS = [
  "Marrakech Menara Airport (RAK)",
  "Casablanca Mohammed V Airport (CMN)",
  "Marrakech City Center / Medina",
  "Agadir Al Massira Airport (AGA)",
];

const DESTINATION_SUGGESTIONS = [
  "Marrakech Hotel / Riad",
  "Marrakech Menara Airport (RAK)",
  "Casablanca City Center",
  "Essaouira",
  "Agafay Desert",
];

const fieldBase =
  "h-10 w-full rounded-md border border-white/30 bg-navy-deep/35 px-3 text-sm text-secondary-foreground placeholder:text-secondary-foreground/75 outline-hidden backdrop-blur-xs transition-colors focus:border-primary focus:bg-navy-deep/60 focus:ring-1 focus:ring-primary";

const labelBase = "mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary drop-shadow-xs";

function loadTransferSubmission() {
  return Promise.all([import("@/lib/inquiry-schema"), import("@/lib/inquiries.functions")]);
}

export function HeroTransferForm() {
  const copy = useCopy();
  const locale = useLocale();
  const listPickupId = useId();
  const listDestId = useId();

  const [step, setStep] = useState<"trip" | "contact" | "done">("trip");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [vehicle, setVehicle] = useState<string>(VEHICLES[0].name);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function validateTrip(): boolean {
    const errs: Record<string, string> = {};
    if (!pickup.trim()) errs["pickup"] = "Enter pickup location";
    if (!dropoff.trim()) errs["dropoff"] = "Enter destination";
    if (!date || !isUpcomingDate(date)) errs["date"] = "Choose a valid date";
    if (!time) errs["time"] = "Choose pickup time";
    const pax = Number(passengers);
    if (!Number.isInteger(pax) || pax < 1 || pax > 50) errs["passengers"] = "1–50 passengers";
    if (!vehicle) errs["vehicle"] = "Select a vehicle";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    if (validateTrip()) {
      setServerError(null);
      setStep("contact");
      void loadTransferSubmission().catch(() => undefined);
    }
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setServerError(null);
    try {
      const [{ bookingSchema }, { submitBooking }] = await loadTransferSubmission();
      const pax = Number(passengers);
      const parsed = bookingSchema.safeParse({
        kind: "transfer",
        service: `Airport Transfer: ${pickup.trim()} to ${dropoff.trim()}`,
        travelDate: date,
        adults: pax,
        children: 0,
        pickup: pickup.trim(),
        dropoff: dropoff.trim(),
        fullName,
        email,
        phone,
        details: {
          pickupTime: time,
          vehicle,
          passengers: String(pax),
        },
        ...(website ? { website } : {}),
      });

      const errs = parsed.success ? {} : fieldErrors(parsed.error);
      setErrors(errs);
      if (!parsed.success || Object.keys(errs).length > 0) return;

      const res = await submitBooking({ data: parsed.data });
      if (res.ok) {
        setStep("done");
      } else {
        setServerError(res.error);
      }
    } catch {
      setServerError("Something went wrong. Please try again or contact us on WhatsApp.");
    } finally {
      setBusy(false);
    }
  }

  function resetForm() {
    setStep("trip");
    setPickup("");
    setDropoff("");
    setDate("");
    setTime("");
    setPassengers("2");
    setVehicle(VEHICLES[0].name);
    setFullName("");
    setEmail("");
    setPhone("");
    setErrors({});
    setServerError(null);
  }

  if (step === "done") {
    return (
      <div
        role="status"
        className="rounded-xl border border-primary/40 bg-navy-deep/50 p-6 text-left text-secondary-foreground shadow-float backdrop-blur-md"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{copy("Request Received")}</p>
            <h2 className="mt-1 text-xl font-semibold text-secondary-foreground">{copy("Your transfer request has been sent")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/80">{copy("Thank you,")}{" "}<strong className="text-secondary-foreground">{fullName.trim()}</strong>{copy(". Your pickup from")}{" "}<strong className="text-secondary-foreground">{pickup}</strong>{" "}{copy("to")}{" "}
              <strong className="text-secondary-foreground">{dropoff}</strong>{" "}{copy("on")}{" "}
              <strong className="text-secondary-foreground">
                {travelDateLabel(date, locale)}{" "}{copy("at")}{" "}{time}
              </strong>{" "}
              ({copy(vehicle)}, {passengers} {Number(passengers) === 1 ? copy("passenger") : copy("passengers")}{copy(") has been received. Our team will confirm shortly.")}</p>
            <Button type="button" size="lg" className="mt-5" onClick={resetForm}>{copy("Book Another Transfer")}</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/15 border-t-2 border-t-primary bg-navy-deep/45 p-5 text-left text-secondary-foreground shadow-float ring-1 ring-white/10 backdrop-blur-md sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary">{copy("Private Chauffeur Service")}</p>
          <h2 className="text-lg font-semibold text-secondary-foreground sm:text-xl">{copy("Airport Transfer Booking")}</h2>
        </div>
        <span className="rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">{copy("24/7 Pickup")}</span>
      </div>

      {step === "trip" ? (
        <form noValidate onSubmit={handleContinue} className="grid gap-3.5 sm:grid-cols-2">
          <Honeypot value={website} onChange={setWebsite} />

          <div className="sm:col-span-2">
            <label htmlFor="hero-pickup" className={labelBase}>
              <MapPin className="size-3.5" aria-hidden="true" />{copy("Pickup Location")}</label>
            <input
              id="hero-pickup"
              type="text"
              list={listPickupId}
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder={copy("e.g. Marrakech Menara Airport (RAK)")}
              aria-invalid={Boolean(errors["pickup"])}
              className={cn(fieldBase, errors["pickup"] && "border-destructive")}
            />
            <datalist id={listPickupId}>
              {PICKUP_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            {errors["pickup"] && (
              <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["pickup"], copy)}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="hero-dropoff" className={labelBase}>
              <MapPin className="size-3.5" aria-hidden="true" />{copy("Destination")}</label>
            <input
              id="hero-dropoff"
              type="text"
              list={listDestId}
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              placeholder={copy("e.g. Hotel / Riad in Marrakech")}
              aria-invalid={Boolean(errors["dropoff"])}
              className={cn(fieldBase, errors["dropoff"] && "border-destructive")}
            />
            <datalist id={listDestId}>
              {DESTINATION_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            {errors["dropoff"] && (
              <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["dropoff"], copy)}</p>
            )}
          </div>

          <div>
            <label htmlFor="hero-date" className={labelBase}>
              <CalendarDays className="size-3.5" aria-hidden="true" />{copy("Pickup Date")}</label>
            <input
              id="hero-date"
              type="date" lang={locale}
              min={todayIso()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-invalid={Boolean(errors["date"])}
              className={cn(fieldBase, "[color-scheme:dark]", errors["date"] && "border-destructive")}
            />
            {errors["date"] && <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["date"], copy)}</p>}
          </div>

          <div>
            <label htmlFor="hero-time" className={labelBase}>
              <Clock className="size-3.5" aria-hidden="true" />{copy("Pickup Time")}</label>
            <input
              id="hero-time"
              type="time" lang={locale}
              value={time}
              onChange={(e) => setTime(e.target.value)}
              aria-invalid={Boolean(errors["time"])}
              className={cn(fieldBase, "[color-scheme:dark]", errors["time"] && "border-destructive")}
            />
            {errors["time"] && <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["time"], copy)}</p>}
          </div>

          <div>
            <label htmlFor="hero-passengers" className={labelBase}>
              <Users className="size-3.5" aria-hidden="true" />{copy("Number of Passengers")}</label>
            <input
              id="hero-passengers"
              type="number"
              min={1}
              max={50}
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              aria-invalid={Boolean(errors["passengers"])}
              className={cn(fieldBase, errors["passengers"] && "border-destructive")}
            />
            {errors["passengers"] && (
              <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["passengers"], copy)}</p>
            )}
          </div>

          <div>
            <label htmlFor="hero-vehicle" className={labelBase}>
              <Car className="size-3.5" aria-hidden="true" />{copy("Vehicle Selection")}</label>
            <select
              id="hero-vehicle"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              aria-invalid={Boolean(errors["vehicle"])}
              className={cn(fieldBase, errors["vehicle"] && "border-destructive")}
            >
              {VEHICLES.map((v) => (
                <option key={v.id} value={v.name} className="bg-navy-deep text-secondary-foreground">
                  {copy(v.name)}
                </option>
              ))}
              <option value="No preference" className="bg-navy-deep text-secondary-foreground">{copy("No preference")}</option>
            </select>
            {errors["vehicle"] && (
              <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["vehicle"], copy)}</p>
            )}
          </div>

          <div className="pt-1 sm:col-span-2">
            <Button
              type="submit"
              size="xl"
              className="w-full font-semibold shadow-lg shadow-primary/20 transition-all hover:shadow-primary/35"
            >{copy("Book Now")}</Button>
          </div>
        </form>
      ) : (
        <form noValidate onSubmit={handleConfirm} className="grid gap-3.5 sm:grid-cols-2">
          <Honeypot value={website} onChange={setWebsite} />

          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-secondary-foreground/85 sm:col-span-2">
            <span className="truncate">
              <strong className="text-primary">{pickup}</strong> →{" "}
              <strong className="text-primary">{dropoff}</strong> · {travelDateLabel(date, locale)} {time} · {passengers}{" "}{copy("pax ·")}{" "}{copy(vehicle)}
            </span>
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep("trip");
              }}
              className="shrink-0 font-semibold text-primary underline underline-offset-2"
            >{copy("Edit")}</button>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="hero-fullname" className={labelBase}>{copy("Full Name")}</label>
            <input
              id="hero-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={copy("Your full name")}
              aria-invalid={Boolean(errors["fullName"])}
              className={cn(fieldBase, errors["fullName"] && "border-destructive")}
            />
            {errors["fullName"] && (
              <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["fullName"], copy)}</p>
            )}
          </div>

          <div>
            <label htmlFor="hero-email" className={labelBase}>{copy("Email")}</label>
            <input
              id="hero-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy("you@example.com")}
              aria-invalid={Boolean(errors["email"])}
              className={cn(fieldBase, errors["email"] && "border-destructive")}
            />
            {errors["email"] && <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["email"], copy)}</p>}
          </div>

          <div>
            <label htmlFor="hero-phone" className={labelBase}>{copy("Phone / WhatsApp")}</label>
            <input
              id="hero-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+212 600 000000"
              aria-invalid={Boolean(errors["phone"])}
              className={cn(fieldBase, errors["phone"] && "border-destructive")}
            />
            {errors["phone"] && <p className="mt-1 text-xs text-red-300">{fieldErrorLabel(errors["phone"], copy)}</p>}
          </div>

          {serverError && (
            <p role="alert" className="text-xs text-red-300 sm:col-span-2">
              {copy(serverError)}
            </p>
          )}

          <div className="flex gap-2.5 pt-1 sm:col-span-2">
            <Button
              type="button"
              variant="onDark"
              size="xl"
              onClick={() => {
                setErrors({});
                setStep("trip");
              }}
            >{copy("Back")}</Button>
            <Button type="submit" size="xl" disabled={busy} className="flex-1 font-semibold">
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />{copy("Sending…")}</>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
