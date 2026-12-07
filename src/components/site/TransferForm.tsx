import { useCopy } from "@/lib/i18n/react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/lib/inquiries.functions";
import { bookingSchema, fieldErrors, type BookingInput } from "@/lib/inquiry-schema";
import { TRANSFERS, TRANSFER_PRICE, VEHICLES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Field, FormError, FormSuccess, Honeypot, inputClass, todayIso, useInquiry } from "./form-kit";
import { Stepper } from "./Stepper";

export function TransferForm({ initialTransfer }: { initialTransfer?: string | undefined }) {
  const copy = useCopy();
  const [transferId, setTransferId] = useState(TRANSFERS.find((t) => t.id === initialTransfer)?.id ?? "");
  const [tripType, setTripType] = useState("One-way");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [flight, setFlight] = useState("");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [vehicle, setVehicle] = useState("No preference");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const inquiry = useInquiry<BookingInput>(submitBooking);
  const transfer = TRANSFERS.find((t) => t.id === transferId);

  function onSubmit() {
    const parsed = bookingSchema.safeParse({
      kind: "transfer",
      service: transfer?.title ?? "",
      ...(date ? { travelDate: date } : {}),
      adults: passengers,
      children: 0,
      ...(pickup.trim() ? { pickup } : {}),
      ...(dropoff.trim() ? { dropoff } : {}),
      fullName,
      email,
      phone,
      ...(message.trim() ? { message } : {}),
      details: {
        tripType,
        ...(transfer ? { airport: transfer.airport } : {}),
        ...(time ? { arrivalTime: time } : {}),
        ...(flight.trim() ? { flightNumber: flight.trim().slice(0, 20) } : {}),
        luggage: String(luggage),
        vehicle,
      },
      ...(website ? { website } : {}),
    });
    const errs = parsed.success ? {} : fieldErrors(parsed.error, copy);
    if (!date) errs["travelDate"] = "Please choose the arrival date";
    if (!time) errs["time"] = "Please choose the arrival time";
    if (!pickup.trim()) errs["pickup"] = "Please enter the pickup location";
    if (!dropoff.trim()) errs["dropoff"] = "Please enter the drop-off location";
    setErrors(errs);
    if (parsed.success && Object.keys(errs).length === 0) inquiry.submit(parsed.data);
  }

  if (inquiry.done) {
    return (
      <FormSuccess title={copy("Your transfer request has been sent")}>
        <p>{copy("Thank you,")}{" "}{fullName.trim()}{copy(". We have received your request for")}{" "}
          <strong className="text-foreground">{copy(transfer?.title)}</strong>{copy(". This is a request, not a confirmed reservation — our team will contact you to confirm the details and the price.")}</p>
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="grid grid-cols-1 gap-5 rounded-xl border border-border bg-card p-5 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <Honeypot value={website} onChange={setWebsite} />
      <Field label={copy("Choose your transfer")} required error={errors["service"]}>
        {(p) => (
          <select {...p} value={transferId} onChange={(e) => setTransferId(e.target.value)} className={inputClass}>
            <option value="">{copy("Choose…")}</option>
            {TRANSFERS.map((t) => (
              <option key={t.id} value={t.id}>
                {copy(t.title)} - {copy(TRANSFER_PRICE)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label={copy("One-way or return")}>
        {(p) => (
          <select {...p} value={tripType} onChange={(e) => setTripType(e.target.value)} className={inputClass}>
            <option value="One-way">{copy("One-way")}</option>
            <option value="Return">{copy("Return")}</option>
          </select>
        )}
      </Field>
      {transfer && (
        <p className="rounded-md bg-muted p-3 sm:col-span-2">
          <span className="text-muted-foreground">{copy("Airport:")}{" "}</span>
          <strong>{copy(transfer.airport)}</strong>
        </p>
      )}
      <Field label={copy("Pickup location")} required error={errors["pickup"]}>
        {(p) => <input {...p} value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder={copy("Airport, hotel, riad…")} maxLength={200} className={inputClass} />}
      </Field>
      <Field label={copy("Drop-off location")} required error={errors["dropoff"]}>
        {(p) => <input {...p} value={dropoff} onChange={(e) => setDropoff(e.target.value)} placeholder={copy("Hotel, riad, address…")} maxLength={200} className={inputClass} />}
      </Field>
      <Field label={copy("Arrival date")} required error={errors["travelDate"]}>
        {(p) => <input {...p} type="date" min={todayIso()} value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />}
      </Field>
      <Field label={copy("Arrival time")} required error={errors["time"]}>
        {(p) => <input {...p} type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} />}
      </Field>
      <Field label={copy("Flight number")}>
        {(p) => <input {...p} value={flight} onChange={(e) => setFlight(e.target.value)} maxLength={20} className={inputClass} />}
      </Field>
      <Field label={copy("Preferred vehicle")}>
        {(p) => (
          <select {...p} value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={inputClass}>
            <option value="No preference">{copy("No preference")}</option>
            {VEHICLES.map((v) => (
              <option key={v.id} value={v.name}>{copy(v.name)}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label={copy("Number of passengers")} required error={errors["adults"]}>
        {(p) => <Stepper id={p.id} value={passengers} min={1} onChange={setPassengers} label={copy("passengers")} />}
      </Field>
      <Field label={copy("Luggage quantity")}>
        {(p) => <Stepper id={p.id} value={luggage} min={0} onChange={setLuggage} label={copy("luggage")} />}
      </Field>
      <Field label={copy("Full name")} required error={errors["fullName"]} className="sm:col-span-2">
        {(p) => <input {...p} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} className={inputClass} />}
      </Field>
      <Field label={copy("Email")} required error={errors["email"]}>
        {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} className={inputClass} />}
      </Field>
      <Field label={copy("Phone number")} required error={errors["phone"]}>
        {(p) => <input {...p} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} className={inputClass} />}
      </Field>
      <Field label={copy("Additional requirements")} error={errors["message"]} className="sm:col-span-2">
        {(p) => <textarea {...p} value={message} onChange={(e) => setMessage(e.target.value)} rows={4} maxLength={2000} className={cn(inputClass, "h-auto py-3")} />}
      </Field>
      <div className="space-y-4 sm:col-span-2">
        <FormError message={inquiry.error} />
        <Button type="submit" size="xl" disabled={inquiry.pending} className="w-full sm:w-auto">
          {inquiry.pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {inquiry.pending ? copy("Sending…") : copy("Send transfer request")}
        </Button>
        <p className="text-sm text-muted-foreground">{copy("This sends a request, not a confirmed reservation. No payment is taken online.")}</p>
      </div>
    </form>
  );
}
