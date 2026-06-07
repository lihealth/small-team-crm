import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { CoverImage } from "@/components/CoverImage";
import { NewsBody } from "@/components/NewsBody";
import { routing } from "@/i18n/routing";
import {
  getNewsArticle,
  getNewsArticles,
  newsBodyParagraphs,
  newsCategoryKey,
  newsExcerpt,
  newsTitle,
} from "@/lib/news";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getNewsArticles().map((a) => ({ locale, slug: a.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = getNewsArticle(slug);
  const t = await getTranslations({ locale, namespace: "News" });
  if (!article) return { title: t("notFound") };
  const loc = locale as Locale;
  return pageMetadata(loc, `/news/${slug}`, {
    title: newsTitle(article, loc),
    description: newsExcerpt(article, loc),
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = loc as Locale;
  const t = await getTranslations("News");

  const article = getNewsArticle(slug);
  if (!article) notFound();

  const title = newsTitle(article, locale);
  const excerpt = newsExcerpt(article, locale);
  const body = newsBodyParagraphs(article, locale);
  const cat = t(`category.${newsCategoryKey(article.category)}`);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/news" className="text-sm font-medium text-indigo-700 hover:underline">
        ← {t("backToList")}
      </Link>

      <div className="relative mt-6 overflow-hidden rounded-2xl">
        <div className="relative h-48 md:h-56">
          <CoverImage
            src={article.image.src}
            alt={article.image.alt}
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 to-transparent" />
        </div>
      </div>

      <header className="mt-8">
        <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
          {cat}
        </span>
        <time dateTime={article.publishedAt} className="ml-3 text-xs text-zinc-400">
          {article.publishedAt}
        </time>
        <h1 className="mt-3 text-3xl font-bold text-indigo-950">{title}</h1>
        <p className="mt-3 text-lg text-zinc-600">{excerpt}</p>
      </header>

      <div className="mt-8">
        <NewsBody paragraphs={body} />
      </div>

      {article.sources.length > 0 ? (
        <footer className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-sm text-zinc-600">
          <p className="font-medium text-zinc-800">{t("sources")}</p>
          <ul className="mt-2 list-disc pl-5">
            {article.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </footer>
      ) : null}
    </article>
  );
}
