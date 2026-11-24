import { createServerFn } from "@tanstack/react-start";
import {
  getCookie,
  getRequest,
  getRequestHeader,
  getRequestUrl,
  setCookie,
  setResponseHeader,
} from "@tanstack/react-start/server";

import {
  AUTOMATIC_LOCALE_COOKIE,
  isLocale,
  MANUAL_LOCALE_COOKIE,
  resolveVisitorLocale,
  type Locale,
  type LocaleMode,
} from "@/lib/locale";

export type VisitorLocale = { locale: Locale; mode: LocaleMode };

export const getVisitorLocale = createServerFn({ method: "GET" }).handler((): VisitorLocale => {
  const savedLocale = getCookie(MANUAL_LOCALE_COOKIE);
  const request = getRequest();
  const cfMetadata = Reflect.get(request, "cf");
  const cfCountry =
    typeof cfMetadata === "object" && cfMetadata !== null
      ? Reflect.get(cfMetadata, "country")
      : undefined;
  const countryCode = getRequestHeader("cf-ipcountry") ??
    (typeof cfCountry === "string" ? cfCountry : undefined);
  const locale = resolveVisitorLocale({
    savedLocale,
    countryCode,
    acceptLanguage: getRequestHeader("accept-language"),
  });
  const mode: LocaleMode = isLocale(savedLocale) ? "manual" : "automatic";

  if (mode === "automatic") {
    setCookie(AUTOMATIC_LOCALE_COOKIE, locale, {
      path: "/",
      sameSite: "lax",
      secure: getRequestUrl().protocol === "https:",
    });
  }

  setResponseHeader("Cache-Control", "private, no-store");
  return { locale, mode };
});