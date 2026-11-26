export type Locale = "ar" | "en";
export type LocaleMode = "automatic" | "manual";

export const LOCALE_STORAGE_KEY = "sv-locale";
export const MANUAL_LOCALE_COOKIE = "sv-locale";
export const AUTOMATIC_LOCALE_COOKIE = "sv-auto-locale";

const ARABIC_COUNTRIES = new Set([
  "DZ", "BH", "KM", "DJ", "EG", "IQ", "JO", "KW", "LB", "LY", "MR", "MA",
  "OM", "PS", "QA", "SA", "SO", "SD", "SY", "TN", "AE", "YE",
]);

export function isLocale(value: unknown): value is Locale {
  return value === "ar" || value === "en";
}

export function localeFromMatches(matches: readonly { routeId: string; loaderData?: unknown }[]): Locale {
  const rootData = matches.find((match) => match.routeId === "__root__")?.loaderData;
  if (typeof rootData === "object" && rootData !== null && "locale" in rootData) {
    const locale = Reflect.get(rootData, "locale");
    if (isLocale(locale)) return locale;
  }
  return "ar";
}

export function resolveVisitorLocale({
  savedLocale,
  countryCode,
  acceptLanguage,
}: {
  savedLocale?: string | null | undefined;
  countryCode?: string | null | undefined;
  acceptLanguage?: string | null | undefined;
}): Locale {
  if (isLocale(savedLocale)) return savedLocale;

  const preferredLanguage = acceptLanguage
    ?.split(",")
    .map((entry) => entry.split(";")[0]?.trim().toLowerCase())
    .find((language) => language?.startsWith("ar") || language?.startsWith("en"));

  if (preferredLanguage?.startsWith("ar")) return "ar";

  const country = countryCode?.trim().toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country)) {
    return ARABIC_COUNTRIES.has(country) ? "ar" : "en";
  }

  return "en";
}