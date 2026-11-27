import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <p className="text-muted-foreground mt-3">{t("description")}</p>
      <Link
        href="/"
        className="mt-6 inline-flex underline underline-offset-4"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
