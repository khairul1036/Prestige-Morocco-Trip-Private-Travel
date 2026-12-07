import { createElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { hydrate } from "@tanstack/react-router/ssr/client";
import { getRouter } from "@/router";
import { isLocale } from "@/lib/i18n/locales";
import { makeI18n } from "@/lib/i18n/messages";
import { getCatalog } from "@/lib/i18n/resources";
import { App } from "./App";

export async function hydrateApp() {
  const element = document.getElementById("site-app");
  const locale = element?.dataset["locale"];
  if (!element || !isLocale(locale)) return;

  const router = getRouter(undefined, locale);
  const [catalog] = await Promise.all([getCatalog(locale), hydrate(router)]);
  window.$_TSR?.h();
  const i18n = makeI18n(locale, catalog);
  hydrateRoot(element, createElement(App, { locale, router, i18n }));
}
