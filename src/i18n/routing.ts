import { defineRouting } from "next-intl/routing";

export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];

// "as-needed" keeps Vietnamese on unprefixed URLs (/wallpaper) and puts English
// under /en, so existing links keep working.
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: "vi",
  localePrefix: "as-needed",
});
