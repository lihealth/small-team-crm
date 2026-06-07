"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { siteNameMessageKey } from "@/lib/locale-utils";
import { isModuleEnabled } from "@/lib/site-config";
import type { Locale } from "@/i18n/routing";

const BASE_NAV = [
  { href: "/", key: "home" },
  { href: "/products", key: "products" },
  { href: "/compare", key: "compare" },
  { href: "/guides/how-to-choose-crm", key: "guide" },
  { href: "/faq", key: "faq" },
] as const;

export function SiteHeader() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Nav");
  const site = useTranslations("Site");
  const nameKey = siteNameMessageKey(locale);
  const nav = isModuleEnabled("news")
    ? [...BASE_NAV.slice(0, 3), { href: "/news", key: "news" as const }, ...BASE_NAV.slice(3)]
    : [...BASE_NAV];

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-900/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight text-indigo-950">
          {site(nameKey)}
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label={site("mainNav")}>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-indigo-50 hover:text-indigo-900"
            >
              {t(item.key)}
            </Link>
          ))}
          <LocaleSwitcher />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <LocaleSwitcher />
          <details className="relative">
            <summary className="cursor-pointer list-none rounded-lg border border-zinc-200 px-3 py-2 text-sm">
              {site("menu")}
            </summary>
            <nav className="absolute right-0 mt-2 w-48 rounded-xl border border-zinc-200 bg-white p-2 shadow-lg">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-indigo-50"
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
