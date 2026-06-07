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
  const t = await getTranslations({ locale, namespace: "Faq" });
  return pageMetadata(locale as Locale, "/faq", {
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Faq");
  const items = t.raw("items") as { q: string; a: string }[];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t("title")} />
      <dl className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5">
            <dt className="font-semibold text-indigo-950">{item.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-zinc-700">{item.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
