import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useCopy } from "@/lib/i18n/react";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, align = "left", as: Tag = "h2", action, className }: Props) {
  const copy = useCopy();
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-1">{copy(eyebrow)}</p>}
        <Tag className="text-balance text-3xl font-semibold leading-tight md:text-[2.4rem]">{copy(title)}</Tag>
        {text && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{copy(text)}</p>}
      </div>
      {action && (
        <div className="max-w-full shrink-0 [&>a]:h-auto [&>a]:min-h-12 [&>a]:max-w-full [&>a]:whitespace-normal [&>a]:py-2 [&>a]:text-center">
          {action}
        </div>
      )}
    </div>
  );
}
