import { createContext, useContext, useMemo } from "react";
import { I18nContext, useTranslation } from "react-i18next";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";
import { copyFrom, makeI18n } from "./messages";

const english = makeI18n(DEFAULT_LOCALE);

export const LocaleSwitchContext = createContext<((locale: Locale, href: string) => Promise<void>) | null>(null);

export function useCopy() {
  const context = useContext(I18nContext);
  const { i18n, t } = useTranslation(undefined, { i18n: context?.i18n ?? english });
  return useMemo(() => copyFrom(i18n, t), [i18n, t]);
}

export function useLocale() {
  const context = useContext(I18nContext);
  const { i18n } = useTranslation(undefined, { i18n: context?.i18n ?? english });
  const locale = i18n.language;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}
