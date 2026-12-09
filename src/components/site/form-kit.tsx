import { useCopy } from "@/lib/i18n/react";
import { useId, useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { fieldErrorLabel, type FieldError } from "@/lib/inquiry-validation";

export const inputClass =
  "h-12 w-full min-w-0 rounded-md border border-input bg-background px-3.5 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40 aria-invalid:border-destructive";

type FieldProps = {
  label: string;
  error?: FieldError | undefined;
  required?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

export function Field({ label, error, required, className, children }: FieldProps) {
  const copy = useCopy();
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.95rem] font-medium">
        {copy(label)}
        {required && <span className="text-destructive" aria-hidden="true"> *</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), ...(error ? { "aria-describedby": errId } : {}) })}
      {error && (
        <p id={errId} className="text-sm text-destructive">
          {fieldErrorLabel(error, copy)}
        </p>
      )}
    </div>
  );
}

/** Hidden field real visitors never fill; filled submissions are discarded by the server. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const copy = useCopy();
  return (
    <div className="hidden" aria-hidden="true">
      <label>{copy("Website")}<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function FormError({ message }: { message: string | null }) {
  const copy = useCopy();
  if (!message) return null;
  return (
    <p role="alert" className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-destructive">
      <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      {copy(message)}
    </p>
  );
}

export function FormSuccess({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-xl border border-border bg-muted p-8 text-center">
      <CheckCircle2 className="size-12 text-gold-deep" aria-hidden="true" />
      <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-muted-foreground">{children}</div>
    </div>
  );
}

type Result = { ok: true } | { ok: false; error: string };

/** Runs a save and reports success only once the server confirms it was stored. */
export function useInquiry<T>(send: (input: { data: T }) => Promise<Result>) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: (data: T) => send({ data }),
    onSuccess: (res) => {
      if (res.ok) setDone(true);
      else setError(res.error);
    },
    onError: () =>
      setError("We could not send your request. Please check your connection and try again."),
  });
  return {
    done,
    error,
    pending: mutation.isPending,
    submit: (data: T) => {
      if (mutation.isPending) return;
      setError(null);
      mutation.mutate(data);
    },
    reset: () => {
      setDone(false);
      setError(null);
    },
  };
}

export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
