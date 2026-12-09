import { useRouterState } from "@tanstack/react-router";
import { useContext } from "react";
import { ChevronDown } from "lucide-react";
import { LocaleSwitchContext, useCopy, useLocale } from "@/lib/i18n/react";
import { LANGUAGES, LOCALES, localePath } from "@/lib/i18n/locales";
import { getCatalog } from "@/lib/i18n/resources";

export function LanguageSwitcher() {
  const copy = useCopy();
  const switchLocale = useContext(LocaleSwitchContext);
  const locale = useLocale();
  const href = useRouterState({ select: (state) => state.location.href });
  function preloadLanguages() {
    for (const language of LOCALES) {
      if (language !== locale && language !== "en") {
        void getCatalog(language).catch(() => undefined);
      }
    }
  }

  return (
    <details className="relative z-50" onToggle={(event) => {
      if (event.currentTarget.open) preloadLanguages();
    }}>
      <summary
        aria-label={copy("Choose language")}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") preloadLanguages();
        }}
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
                if (!switchLocale || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                event.currentTarget.closest("details")?.removeAttribute("open");
                const target = localePath(language, href);
                void switchLocale(language, target).catch(() => window.location.assign(target));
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
