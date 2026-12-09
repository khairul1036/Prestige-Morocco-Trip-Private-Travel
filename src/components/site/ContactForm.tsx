import { useCopy } from "@/lib/i18n/react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitContact } from "@/lib/inquiries.functions";
import { contactSchema, fieldErrors, type FieldError, type ContactInput } from "@/lib/inquiry-schema";
import { cn } from "@/lib/utils";
import { Field, FormError, FormSuccess, Honeypot, inputClass, useInquiry } from "./form-kit";

export function ContactForm() {
  const copy = useCopy();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const inquiry = useInquiry<ContactInput>(submitContact);

  if (inquiry.done) {
    return (
      <FormSuccess title={copy("Your message has been sent")}>
        <p>{copy("Thank you,")}{" "}{fullName.trim()}{copy(". We have received your message and will get back to you.")}</p>
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const parsed = contactSchema.safeParse({
          fullName,
          email,
          ...(phone.trim() ? { phone } : {}),
          ...(subject.trim() ? { subject } : {}),
          message,
          ...(website ? { website } : {}),
        });
        setErrors(parsed.success ? {} : fieldErrors(parsed.error));
        if (parsed.success) inquiry.submit(parsed.data);
      }}
      className="grid gap-5 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <Honeypot value={website} onChange={setWebsite} />
      <Field label={"Full name"} required error={errors["fullName"]}>
        {(p) => <input {...p} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} className={inputClass} />}
      </Field>
      <Field label={"Email address"} required error={errors["email"]}>
        {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} className={inputClass} />}
      </Field>
      <Field label={"Phone number"} error={errors["phone"]}>
        {(p) => <input {...p} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} className={inputClass} />}
      </Field>
      <Field label={"Subject"} error={errors["subject"]}>
        {(p) => <input {...p} value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={150} className={inputClass} />}
      </Field>
      <Field label={"Message"} required error={errors["message"]} className="sm:col-span-2">
        {(p) => <textarea {...p} value={message} onChange={(e) => setMessage(e.target.value)} rows={6} maxLength={3000} className={cn(inputClass, "h-auto py-3")} />}
      </Field>
      <div className="space-y-4 sm:col-span-2">
        <FormError message={inquiry.error} />
        <Button type="submit" size="xl" disabled={inquiry.pending}>
          {inquiry.pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {inquiry.pending ? copy("Sending…") : copy("Send Message")}
        </Button>
      </div>
    </form>
  );
}
