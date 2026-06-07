import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import {
  formatPrice,
  getProduct,
  getProducts,
  pricingNotes,
  productCons,
  productPros,
  productSummary,
} from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 86400;

const FEATURE_KEYS = [
  "pipeline",
  "emailSync",
  "calling",
  "mobileApp",
  "api",
  "sso",
  "automation",
] as const;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getProducts().map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };
  return pageMetadata(locale as Locale, `/products/${slug}`, {
    title: `${product.name} — pricing & review`,
    description: productSummary(product, locale as Locale),
  });
}

function featureValue(value: boolean | string): string {
  if (typeof value === "boolean") return value ? "✓" : "—";
  return value;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = loc as Locale;
  const t = await getTranslations("Products");

  const product = getProduct(slug);
  if (!product) notFound();

  const visitUrl = product.affiliateUrl || product.website;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold text-indigo-950">{product.name}</h1>
        <p className="mt-3 text-lg text-zinc-700">{productSummary(product, locale)}</p>
        <p className="mt-2 text-xl font-semibold text-indigo-700">{formatPrice(product)}</p>
        <p className="mt-1 text-sm text-zinc-500">{pricingNotes(product, locale)}</p>
      </header>

      <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-indigo-950">{t("features")}</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {FEATURE_KEYS.filter((k) => k in product.features).map((key) => (
            <div key={key} className="flex justify-between gap-4 text-sm">
              <dt className="text-zinc-600">{t(key)}</dt>
              <dd className="font-medium text-indigo-900">
                {featureValue(product.features[key])}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-indigo-950">{t("integrations")}</h2>
        <p className="mt-3 text-sm text-zinc-700">{product.integrations.join(" · ")}</p>
      </section>

      <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-indigo-950">{t("bestFor")}</h2>
        <ul className="mt-3 list-disc pl-5 text-sm text-zinc-700">
          {product.bestFor.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6">
          <h2 className="font-semibold text-emerald-900">{t("pros")}</h2>
          <ul className="mt-3 list-disc pl-5 text-sm text-zinc-700">
            {productPros(product, locale).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-rose-200 bg-rose-50/50 p-6">
          <h2 className="font-semibold text-rose-900">{t("cons")}</h2>
          <ul className="mt-3 list-disc pl-5 text-sm text-zinc-700">
            {productCons(product, locale).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={visitUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex justify-center rounded-lg bg-indigo-700 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          {t("visitOfficial")}
        </a>
        <p className="text-xs text-zinc-500">
          {t("lastVerified")}: {product.lastVerifiedAt} · {t("affiliateNote")}
        </p>
      </div>
    </div>
  );
}
