import { readFileSync, existsSync } from "fs";
import { getNewsScheduleFromConfig, resolveDataPath } from "./site-config.mjs";

const schedule = getNewsScheduleFromConfig();

export const SEASON_START = schedule.generationStart ?? "2026-01-01";
export const SEASON_END = schedule.generationEnd ?? "2026-12-31";
export const ARTICLES_PER_DAY = schedule.articlesPerDay;
export const NEWS_GENERATION_ENABLED = schedule.enabled;

const generatedPath = resolveDataPath("data/news-articles-generated.json");
const productsPath = resolveDataPath("data/products.json");
const comparesPath = resolveDataPath("data/compares.json");

export function easternDateString(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(d);
}

export function loadGeneratedFile() {
  if (!existsSync(generatedPath)) {
    return { schema_version: 1, updated_at: null, generation_log: {}, articles: [] };
  }
  return JSON.parse(readFileSync(generatedPath, "utf8"));
}

export function loadProducts() {
  const file = JSON.parse(readFileSync(productsPath, "utf8"));
  return file.products ?? [];
}

export function loadCompares() {
  const file = JSON.parse(readFileSync(comparesPath, "utf8"));
  return file.compares ?? [];
}

export function existingArticleTitles() {
  return loadGeneratedFile().articles.flatMap((a) => [a.title?.en, a.title?.zh]).filter(Boolean);
}

export function existingSlugs() {
  return new Set(loadGeneratedFile().articles.map((a) => a.slug));
}

export function buildNewsContext(dateStr) {
  const products = loadProducts();
  const compares = loadCompares();
  const cfg = getNewsScheduleFromConfig();

  return {
    date: dateStr,
    siteId: cfg.siteId,
    vertical: cfg.vertical,
    domain: cfg.domain,
    aiContext: cfg.aiContext,
    products: products.map((p) => ({
      slug: p.slug,
      name: p.name,
      freeTier: p.pricing?.freeTier,
      paidFrom: p.pricing?.paidFromUsdPerSeatMonth,
      bestFor: p.bestFor?.slice(0, 2),
    })),
    compares: compares.map((c) => ({
      slug: c.slug,
      title_en: c.title_en,
      persona: c.persona,
    })),
    existingTitles: existingArticleTitles().slice(-40),
    siteLinks:
      "[CRM tools](/products), [comparisons](/compare), [buyer guide](/guides/how-to-choose-crm), [FAQ](/faq), example product [/products/hubspot-crm], example compare [/compare/hubspot-crm-vs-pipedrive]",
  };
}
