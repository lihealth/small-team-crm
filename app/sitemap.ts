import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/constants";
import { getCompares, getProducts } from "@/lib/data";
import { getNewsArticles } from "@/lib/news";

const STATIC_PATHS = [
  "",
  "/products",
  "/compare",
  "/guides/how-to-choose-crm",
  "/news",
  "/faq",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/affiliate-disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/$/, "");

  const staticEntries = routing.locales.flatMap((locale) =>
    STATIC_PATHS.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: (path === "" ? "daily" : "weekly") as "daily" | "weekly",
      priority: path === "" ? 1 : 0.8,
    })),
  );

  const productEntries = routing.locales.flatMap((locale) =>
    getProducts().map((p) => ({
      url: `${base}/${locale}/products/${p.slug}`,
      lastModified: new Date(p.lastVerifiedAt),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  );

  const compareEntries = routing.locales.flatMap((locale) =>
    getCompares().map((c) => ({
      url: `${base}/${locale}/compare/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  );

  const newsEntries = routing.locales.flatMap((locale) =>
    getNewsArticles().map((a) => ({
      url: `${base}/${locale}/news/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  );

  return [...staticEntries, ...productEntries, ...compareEntries, ...newsEntries];
}
