import { useEffect } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { I18nextProvider } from "react-i18next";
import type { getRouter } from "@/router";
import { LOCALE_PREFERENCE, type Locale } from "@/lib/i18n/locales";
import type { makeI18n } from "@/lib/i18n/messages";

type Props = {
  locale: Locale;
  router: ReturnType<typeof getRouter>;
  i18n: ReturnType<typeof makeI18n>;
};

export function App({ locale, router, i18n }: Props) {
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_PREFERENCE, locale);
    } catch {
      // The locale remains available in the URL when storage is disabled.
    }
  }, [locale]);
  return (
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>
  );
}
