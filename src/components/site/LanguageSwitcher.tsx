import { useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useCopy, useLocale } from "@/lib/i18n/react";
import { LANGUAGES, LOCALES, LOCALE_PREFERENCE, localePath } from "@/lib/i18n/locales";

export function LanguageSwitcher() {
  const copy = useCopy();
  const locale = useLocale();
  const href = useRouterState({ select: (state) => state.location.href });
  return (
    <details className="relative z-50">
      <summary
        aria-label={copy("Choose language")}
        className="flex min-h-8 cursor-pointer list-none items-center gap-1.5 rounded-md px-2 font-medium hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden"
      >
        <span className="uppercase">{locale}</span>
        <ChevronDown className="size-3" aria-hidden="true" />
      </summary>
      <ul className="absolute right-0 top-full z-50 mt-1 min-w-32 rounded-md border border-border bg-popover py-1 text-popover-foreground shadow-float">
        {LOCALES.map((language) => (
          <li key={language}>
            <a
              href={localePath(language, href)}
              hrefLang={language}
              lang={language}
              aria-current={locale === language ? "true" : undefined}
              className="block px-3 py-2 hover:bg-accent aria-[current=true]:font-semibold"
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
                try { window.localStorage.setItem(LOCALE_PREFERENCE, language); } catch { /* URL remains authoritative. */ }
              }}
            >
              {LANGUAGES[language].name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
