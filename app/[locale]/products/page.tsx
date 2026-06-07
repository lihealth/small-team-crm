import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/ProductCard";
import { PageHeader } from "@/components/PageHeader";
import { getProducts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Products" });
  return pageMetadata(locale as Locale, "/products", {
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Products");
  const home = await getTranslations("Home");
  const products = getProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title={t("title")} description={t("desc")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard
            key={p.slug}
            product={p}
            freeLabel={home("freeTier")}
            fromLabel={home("fromPrice")}
          />
        ))}
      </div>
    </div>
  );
}
