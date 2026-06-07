import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CoverImage } from "@/components/CoverImage";
import { newsCategoryKey, newsExcerpt, newsTitle, type NewsArticle } from "@/lib/news";
import type { Locale } from "@/i18n/routing";

export async function NewsCard({ article }: { article: NewsArticle }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("News");
  const title = newsTitle(article, locale);
  const excerpt = newsExcerpt(article, locale);
  const cat = t(`category.${newsCategoryKey(article.category)}`);

  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <div className="relative h-40">
        <CoverImage src={article.image.src} alt={article.image.alt} sizes="400px" />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/70 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-indigo-900">
          {cat}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={article.publishedAt} className="text-xs text-zinc-400">
          {article.publishedAt}
        </time>
        <h2 className="mt-2 text-lg font-semibold leading-snug text-indigo-950 group-hover:text-indigo-800">
          {title}
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-zinc-600">{excerpt}</p>
        <span className="mt-4 text-sm font-medium text-indigo-700">{t("readMore")} →</span>
      </div>
    </Link>
  );
}
