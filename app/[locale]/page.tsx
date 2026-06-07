import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CompareCard } from "@/components/CompareCard";
import { NewsCard } from "@/components/NewsCard";
import { ProductCard } from "@/components/ProductCard";
import { getCompares, getProducts } from "@/lib/data";
import { getNewsArticles } from "@/lib/news";
import { isModuleEnabled } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return pageMetadata(locale as Locale, "", {
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("Home");
  const compareT = await getTranslations("Compare");
  const products = getProducts();
  const compares = getCompares().slice(0, 6);
  const newsArticles = isModuleEnabled("news") ? getNewsArticles().slice(0, 3) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 px-6 py-12 text-white md:px-10">
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{t("heroTitle")}</h1>
        <p className="mt-4 max-w-3xl text-indigo-100">{t("heroDesc")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/guides/how-to-choose-crm"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-900 hover:bg-indigo-50"
          >
            {t("ctaGuide")}
          </Link>
          <Link
            href="/products"
            className="rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t("ctaProducts")}
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-indigo-950">{t("featuredCompare")}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {compares.map((c) => (
            <CompareCard key={c.slug} compare={c} locale={loc} readMore={compareT("readMore")} />
          ))}
        </div>
        <Link
          href="/compare"
          className="mt-4 inline-block text-sm font-medium text-indigo-700 hover:underline"
        >
          {compareT("title")} →
        </Link>
      </section>

      {newsArticles.length > 0 ? (
        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-indigo-950">{t("newsTitle")}</h2>
              <p className="mt-1 text-sm text-zinc-600">{t("newsDesc")}</p>
            </div>
            <Link
              href="/news"
              className="shrink-0 text-sm font-medium text-indigo-700 hover:underline"
            >
              {t("newsCta")} →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {newsArticles.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-indigo-950">{t("allProducts")}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard
              key={p.slug}
              product={p}
              freeLabel={t("freeTier")}
              fromLabel={t("fromPrice")}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
