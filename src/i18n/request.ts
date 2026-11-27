import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

// Locale comes from the [locale] root segment (next/root-params, Next 16.3+),
// which keeps every page statically renderable.
export default getRequestConfig(async ({ locale }) => {
  const resolved = locale ?? (await rootParams.locale());

  if (!hasLocale(routing.locales, resolved)) {
    notFound();
  }

  return {
    locale: resolved,
    messages: (await import(`../../messages/${resolved}.json`)).default,
  };
});
