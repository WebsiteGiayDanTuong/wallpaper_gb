"use client";

import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Two plain links, one per locale, pointing at the current page. No client-side
 * state needed: the proxy remembers the choice in a cookie.
 */
export function LocaleSwitcher() {
  const t = useTranslations("localeSwitcher");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("label")}
      className="text-muted-foreground flex items-center gap-1 text-xs"
    >
      {routing.locales.map((item) => {
        const isCurrent = item === locale;
        // Computed here instead of via next-intl's <Link locale>, which always
        // forces a prefix and would turn the default locale into /vi.
        const href = getPathname({
          href: pathname,
          locale: item,
          forcePrefix: false,
        });

        return (
          <NextLink
            key={item}
            href={href}
            hrefLang={item}
            title={t(item)}
            aria-current={isCurrent ? "true" : undefined}
            className={cn(
              "rounded-md px-1.5 py-1 uppercase transition-colors hover:bg-muted hover:text-foreground",
              isCurrent && "bg-muted text-foreground font-semibold",
            )}
          >
            {item}
          </NextLink>
        );
      })}
    </nav>
  );
}
