import type { Metadata } from "next";

import { PageBody } from "@/components/page-body";
import { getPage } from "@/lib/content";

const slug = "sales";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getPage(locale, slug);

  return {
    title: page.title,
    description: page.description ?? undefined,
  };
}

export default async function SalesPage({ params }: Props) {
  const { locale } = await params;
  const page = await getPage(locale, slug);

  return <PageBody page={page} />;
}
