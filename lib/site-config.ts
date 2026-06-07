import siteConfigJson from "@/site.config.json";

export interface SiteConfig {
  id: string;
  vertical: string;
  brand: {
    name: Record<string, string>;
    tagline?: Record<string, string>;
    description?: Record<string, string>;
    domain: string;
  };
  i18n: { defaultLocale: string; locales: string[] };
  content: {
    modules: Partial<Record<string, boolean>>;
  };
}

const config = siteConfigJson as SiteConfig;

export function getSiteConfig(): SiteConfig {
  return config;
}

export function isModuleEnabled(
  module: keyof NonNullable<SiteConfig["content"]["modules"]>,
): boolean {
  return config.content.modules[module] === true;
}

export function brandText(
  field: Record<string, string> | undefined,
  locale: string,
): string {
  if (!field) return "";
  if (locale === "zh-Hant" && field["zh-Hant"]) return field["zh-Hant"];
  if ((locale === "zh" || locale === "zh-Hant") && field.zh) return field.zh;
  return field.en ?? "";
}
