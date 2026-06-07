import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/lib/constants";

const baseUrl = () => SITE_URL.replace(/\/$/, "");

export function localePath(locale: Locale, path = ""): string {
  const normalized = path.startsWith("/") ? path : path ? `/${path}` : "";
  return normalized === "" || normalized === "/"
    ? `/${locale}`
    : `/${locale}${normalized}`;
}

export function absoluteLocaleUrl(locale: Locale, path = ""): string {
  return `${baseUrl()}${localePath(locale, path)}`;
}

export function pageMetadata(
  locale: Locale,
  path: string,
  meta: { title: string; description?: string },
): Metadata {
  const url = absoluteLocaleUrl(locale, path);
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteLocaleUrl(l as Locale, path)]),
  );
  languages["x-default"] = absoluteLocaleUrl(routing.defaultLocale as Locale, path);

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages },
    openGraph: { type: "website", url, title: meta.title, description: meta.description },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}
