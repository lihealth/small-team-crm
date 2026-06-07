import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { CONTACT_EMAIL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Legal" });
  return pageMetadata(locale as Locale, "/contact", { title: t("contactTitle") });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t("contactTitle")} />
      <div className="prose-content rounded-xl border border-zinc-200 bg-white p-6">
        <p>{t("contactBody")}</p>
        <p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-indigo-700 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
