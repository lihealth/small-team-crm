"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const LABELS: Record<Locale, string> = {
  en: "EN",
  zh: "中文",
  "zh-Hant": "繁體",
};

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  return (
    <select
      value={locale}
      onChange={(e) => router.replace(pathname, { locale: e.target.value as Locale })}
      className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-sm text-zinc-700"
      aria-label="Language"
    >
      {(Object.keys(LABELS) as Locale[]).map((loc) => (
        <option key={loc} value={loc}>
          {LABELS[loc]}
        </option>
      ))}
    </select>
  );
}
