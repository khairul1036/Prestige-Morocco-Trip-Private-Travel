import { useEffect, useRef, useState } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { I18nextProvider } from "react-i18next";
import { localeRewrite, type getRouter } from "@/router";
import { LOCALE_PREFERENCE, parseLocalePath, type Locale } from "@/lib/i18n/locales";
import type { makeI18n } from "@/lib/i18n/messages";
import { getCatalog } from "@/lib/i18n/resources";
import { LocaleSwitchContext } from "@/lib/i18n/react";

type Props = {
  locale: Locale;
  router: ReturnType<typeof getRouter>;
  i18n: ReturnType<typeof makeI18n>;
};

export function App({ locale: initialLocale, router, i18n }: Props) {
  const [locale, setLocale] = useState(initialLocale);
  const switchRequest = useRef(0);
  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_PREFERENCE, locale);
    } catch {
      // The locale remains available in the URL when storage is disabled.
    }
  }, [locale]);

  useEffect(() => router.history.subscribe(({ location, action }) => {
    if (action.type !== "PUSH" && action.type !== "REPLACE"
      && parseLocalePath(location.pathname).locale !== i18n.language) window.location.reload();
  }), [router, i18n]);

  async function switchLocale(language: Locale, href: string) {
    const request = ++switchRequest.current;
    if (language === i18n.language) return;
    const startingHref = router.history.location.href;
    const catalog = await getCatalog(language);
    if (request !== switchRequest.current || router.history.location.href !== startingHref) return;
    i18n.addResourceBundle(language, "translation", catalog);
    await i18n.changeLanguage(language);
    router.update({ context: router.options.context, rewrite: localeRewrite(language) });
    router.history.replace(href, router.history.location.state);
    setLocale(language);
  }

  return (
    <I18nextProvider i18n={i18n}>
      <LocaleSwitchContext.Provider value={switchLocale}>
        <RouterProvider router={router} />
      </LocaleSwitchContext.Provider>
    </I18nextProvider>
  );
}
