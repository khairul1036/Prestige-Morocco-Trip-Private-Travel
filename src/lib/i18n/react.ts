import { useContext, useMemo } from "react";
import { I18nContext, useTranslation } from "react-i18next";
import { DEFAULT_LOCALE, isLocale } from "./locales";
import { copyFrom, makeI18n } from "./messages";

const english = makeI18n(DEFAULT_LOCALE);

export function useCopy() {
  const context = useContext(I18nContext);
  const { i18n } = useTranslation(undefined, { i18n: context?.i18n ?? english });
  return useMemo(() => copyFrom(i18n), [i18n]);
}

export function useLocale() {
  const locale = useContext(I18nContext)?.i18n.language;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}
