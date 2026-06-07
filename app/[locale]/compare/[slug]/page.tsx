import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import {
  compareTitle,
  compareVerdict,
  getCompare,
  getCompares,
  getProduct,
} from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 86400;

function matrixLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getCompares().map((c) => ({ locale, slug: c.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const compare = getCompare(slug);
  if (!compare) return { title: "Not found" };
  return pageMetadata(locale as Locale, `/compare/${slug}`, {
    title: compareTitle(compare, locale as Locale),
    description: compareVerdict(compare, locale as Locale),
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = loc as Locale;
  const t = await getTranslations("Compare");

  const compare = getCompare(slug);
  if (!compare) notFound();

  const left = getProduct(compare.left);
  const right = getProduct(compare.right);
  if (!left || !right) notFound();

  const matrixRows = Object.entries(compare.matrix);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-indigo-950">
        {compareTitle(compare, locale)}
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        {t("persona")}: {compare.persona}
      </p>

      <section className="mt-8 rounded-xl border border-indigo-200 bg-indigo-50/60 p-6">
        <h2 className="text-lg font-semibold text-indigo-950">{t("verdict")}</h2>
        <p className="mt-3 leading-relaxed text-zinc-700">
          {compareVerdict(compare, locale)}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-indigo-950">{t("matrix")}</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-medium text-zinc-600">Factor</th>
                <th className="px-4 py-3 font-medium text-indigo-900">{left.name}</th>
                <th className="px-4 py-3 font-medium text-indigo-900">{right.name}</th>
                <th className="px-4 py-3 font-medium text-zinc-600">{t("winner")}</th>
              </tr>
            </thead>
            <tbody>
              {matrixRows.map(([key, row]) => {
                const winnerLabel =
                  row.winner === "tie"
                    ? t("tie")
                    : row.winner === "left"
                      ? left.name
                      : row.winner === "right"
                        ? right.name
                        : "—";
                return (
                  <tr key={key} className="border-b border-zinc-100 last:border-0">
                    <td className="px-4 py-3 text-zinc-700">{matrixLabel(key)}</td>
                    <td className="px-4 py-3">
                      {row.left === true ? "✓" : row.left === false ? "—" : ""}
                    </td>
                    <td className="px-4 py-3">
                      {row.right === true ? "✓" : row.right === false ? "—" : ""}
                    </td>
                    <td className="px-4 py-3 font-medium text-indigo-800">{winnerLabel}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
        <Link href={`/products/${left.slug}`} className="text-indigo-700 hover:underline">
          {left.name} →
        </Link>
        <Link href={`/products/${right.slug}`} className="text-indigo-700 hover:underline">
          {right.name} →
        </Link>
      </div>
    </div>
  );
}
