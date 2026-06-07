import { getTranslations, setRequestLocale } from "next-intl/server";
import { CompareCard } from "@/components/CompareCard";
import { PageHeader } from "@/components/PageHeader";
import { getCompares } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Compare" });
  return pageMetadata(locale as Locale, "/compare", {
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function CompareIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("Compare");
  const compares = getCompares();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title={t("title")} description={t("desc")} />
      <div className="grid gap-4 md:grid-cols-2">
        {compares.map((c) => (
          <CompareCard key={c.slug} compare={c} locale={loc} readMore={t("readMore")} />
        ))}
      </div>
    </div>
  );
}
