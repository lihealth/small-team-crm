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
  const t = await getTranslations({ locale, namespace: "Legal" });
  return pageMetadata(locale as Locale, "/privacy", { title: t("privacyTitle") });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t("privacyTitle")} />
      <div className="prose-content rounded-xl border border-zinc-200 bg-white p-6">
        <p>{t("privacyBody")}</p>
      </div>
    </div>
  );
}
