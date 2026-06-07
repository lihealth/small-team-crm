import type { Locale } from "@/i18n/routing";

export function isChineseLocale(locale: Locale): boolean {
  return locale === "zh" || locale === "zh-Hant";
}

export function siteNameMessageKey(locale: Locale): "nameEn" | "nameZh" | "nameZhHant" {
  if (locale === "zh-Hant") return "nameZhHant";
  if (locale === "zh") return "nameZh";
  return "nameEn";
}

export function htmlLang(locale: Locale): string {
  if (locale === "zh-Hant") return "zh-Hant";
  if (locale === "zh") return "zh-CN";
  return "en";
}

export function pickLocaleText(
  locale: Locale,
  en: string,
  zh?: string,
  zhHant?: string,
): string {
  if (locale === "zh-Hant" && zhHant) return zhHant;
  if (isChineseLocale(locale) && zh) return zh;
  return en;
}

export function openGraphLocale(locale: Locale): string {
  if (locale === "zh-Hant") return "zh_TW";
  if (locale === "zh") return "zh_CN";
  return "en_US";
}
