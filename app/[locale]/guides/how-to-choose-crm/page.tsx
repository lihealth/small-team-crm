import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Guide" });
  return pageMetadata(locale as Locale, "/guides/how-to-choose-crm", {
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Guide");
  const steps = t.raw("steps") as string[];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t("title")} description={t("intro")} />
      <div className="prose-content rounded-xl border border-zinc-200 bg-white p-6">
        <ol>
          {steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-zinc-500">{t("disclaimer")}</p>
      </div>
    </div>
  );
}
