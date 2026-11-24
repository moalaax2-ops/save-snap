import { expect, test } from "bun:test";

import { resolveVisitorLocale } from "../src/lib/locale";

test("Arabic-speaking country defaults to Arabic", () => {
  expect(resolveVisitorLocale({ countryCode: "EG" })).toBe("ar");
});

test("non-Arabic country defaults to English", () => {
  expect(resolveVisitorLocale({ countryCode: "US" })).toBe("en");
});

test("Arabic browser preference is honored outside Arabic countries", () => {
  expect(resolveVisitorLocale({ countryCode: "US", acceptLanguage: "ar-EG,en;q=0.8" })).toBe("ar");
});

test("a saved manual language overrides country and browser defaults", () => {
  expect(resolveVisitorLocale({ savedLocale: "en", countryCode: "EG", acceptLanguage: "ar-EG" })).toBe("en");
});