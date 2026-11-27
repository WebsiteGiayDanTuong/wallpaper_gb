import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import "../globals.css";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MenuBar } from "@/components/menu-bar";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Font variables are consumed by the Tailwind theme in globals.css.
// Every family must cover Vietnamese: the storefront is Vietnamese by default.
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin", "vietnamese"],
});

// Editorial display serif for headings and the wordmark (see docs/design.md).
const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// Prerender both locales at build time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: {
      default: t("title"),
      template: `%s | ${t("siteName")}`,
    },
    description: t("description"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations("metadata");
  const tTopBar = await getTranslations("topBar");
  const tFooter = await getTranslations("footer");

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable}`}
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <NextIntlClientProvider>
          <header className="bg-background/90 sticky top-0 z-50 border-b backdrop-blur">
            <div className="bg-primary text-primary-foreground">
              <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-[0.68rem] tracking-[0.16em] uppercase">
                {tTopBar("categories")}
              </p>
            </div>
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
              <Link
                href="/"
                className="font-display text-lg leading-none tracking-[0.18em] whitespace-nowrap uppercase"
              >
                {t("siteName")}
              </Link>
              <MenuBar />
              <div className="ml-auto">
                <LocaleSwitcher />
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="bg-sand/70 border-t">
            <div className="text-muted-foreground mx-auto flex w-full max-w-7xl flex-col items-center gap-3 px-4 py-10 text-center text-sm">
              <p className="font-display text-foreground text-base tracking-[0.18em] uppercase">
                {t("siteName")}
              </p>
              <p>{tFooter("rights", { year: new Date().getFullYear() })}</p>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
