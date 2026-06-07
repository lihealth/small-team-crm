import type { Locale } from "@/i18n/routing";
import { isChineseLocale } from "@/lib/locale-utils";
import { NEWS_IMAGES, type SiteImage } from "@/lib/site-images";
import newsI18n from "@/data/i18n/news.json";
import generatedNewsFile from "@/data/news-articles-generated.json";

export type NewsCategory = "guide" | "preview" | "analysis" | "recap";

type NewsLocaleOverlay = {
  title: string;
  excerpt: string;
  body: string[];
};

type NewsI18nBucket = Partial<Record<string, NewsLocaleOverlay>>;

export interface NewsArticle {
  slug: string;
  publishedAt: string;
  category: NewsCategory;
  image: SiteImage;
  title: { zh: string; en: string; "zh-Hant"?: string };
  excerpt: { zh: string; en: string; "zh-Hant"?: string };
  body: { zh: string[]; en: string[] };
  sources: string[];
}

const GENERATED_ARTICLES: NewsArticle[] = (
  generatedNewsFile as { articles?: NewsArticle[] }
).articles ?? [];

export function getNewsArticles(): NewsArticle[] {
  return [...GENERATED_ARTICLES].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return GENERATED_ARTICLES.find((a) => a.slug === slug);
}

export function newsText<T extends Record<string, string>>(
  field: T,
  locale: Locale,
): string {
  if (locale === "zh-Hant" && field["zh-Hant"]) return field["zh-Hant"];
  if (isChineseLocale(locale)) return field.zh;
  return field.en;
}

function getNewsOverlay(locale: Locale, slug: string): NewsLocaleOverlay | null {
  const bucket = newsI18n[locale as keyof typeof newsI18n] as NewsI18nBucket | undefined;
  const entry = bucket?.[slug];
  if (!entry?.title?.trim() || !entry.excerpt?.trim() || !entry.body?.length) return null;
  return entry;
}

export function newsTitle(article: NewsArticle, locale: Locale): string {
  return getNewsOverlay(locale, article.slug)?.title ?? newsText(article.title, locale);
}

export function newsExcerpt(article: NewsArticle, locale: Locale): string {
  return getNewsOverlay(locale, article.slug)?.excerpt ?? newsText(article.excerpt, locale);
}

export function newsBodyParagraphs(article: NewsArticle, locale: Locale): string[] {
  const overlay = getNewsOverlay(locale, article.slug);
  if (overlay?.body?.length) return overlay.body;
  if (isChineseLocale(locale)) return article.body.zh;
  return article.body.en;
}

export function defaultNewsImage(hint: string): SiteImage {
  return NEWS_IMAGES[hint] ?? NEWS_IMAGES.saas;
}

export function newsCategoryKey(
  category: NewsCategory,
): "guide" | "preview" | "analysis" | "recap" {
  return category;
}
