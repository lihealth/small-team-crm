import { readFileSync } from "fs";
import { join } from "path";
import type { Locale } from "@/i18n/routing";
import { isChineseLocale, pickLocaleText } from "@/lib/locale-utils";

const dataDir = join(process.cwd(), "data");

function readJson<T>(filename: string): T {
  return JSON.parse(readFileSync(join(dataDir, filename), "utf8")) as T;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  website: string;
  affiliateProgram: string;
  affiliateUrl: string;
  pricing: {
    freeTier: boolean;
    paidFromUsdPerSeatMonth: number | null;
    notes_en: string;
    notes_zh: string;
    pricingPageUrl: string;
  };
  features: Record<string, boolean | string>;
  integrations: string[];
  bestFor: string[];
  pros_en: string[];
  cons_en: string[];
  pros_zh: string[];
  cons_zh: string[];
  summary_en: string;
  summary_zh: string;
  lastVerifiedAt: string;
}

export interface CompareRecord {
  slug: string;
  left: string;
  right: string;
  priority: number;
  title_en: string;
  title_zh: string;
  verdict_en: string;
  verdict_zh: string;
  persona: string;
  matrix: Record<string, { left?: boolean; right?: boolean; winner?: string; note_en?: string }>;
}

type ProductsFile = { products: Product[] };
type ComparesFile = { compares: CompareRecord[]; launch_backlog?: { slug: string }[] };

export function getProducts(): Product[] {
  return readJson<ProductsFile>("products.json").products;
}

export function getProduct(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function getCompares(): CompareRecord[] {
  return readJson<ComparesFile>("compares.json").compares.sort(
    (a, b) => a.priority - b.priority,
  );
}

export function getCompare(slug: string): CompareRecord | undefined {
  return getCompares().find((c) => c.slug === slug);
}

export function productSummary(product: Product, locale: Locale): string {
  return pickLocaleText(locale, product.summary_en, product.summary_zh);
}

export function productPros(product: Product, locale: Locale): string[] {
  return isChineseLocale(locale) ? product.pros_zh : product.pros_en;
}

export function productCons(product: Product, locale: Locale): string[] {
  return isChineseLocale(locale) ? product.cons_zh : product.cons_en;
}

export function pricingNotes(product: Product, locale: Locale): string {
  return pickLocaleText(locale, product.pricing.notes_en, product.pricing.notes_zh);
}

export function compareTitle(compare: CompareRecord, locale: Locale): string {
  return pickLocaleText(locale, compare.title_en, compare.title_zh);
}

export function compareVerdict(compare: CompareRecord, locale: Locale): string {
  return pickLocaleText(locale, compare.verdict_en, compare.verdict_zh);
}

export function formatPrice(product: Product): string {
  if (product.pricing.freeTier && product.pricing.paidFromUsdPerSeatMonth == null) {
    return "Free";
  }
  if (product.pricing.freeTier && product.pricing.paidFromUsdPerSeatMonth != null) {
    return `Free / from $${product.pricing.paidFromUsdPerSeatMonth}`;
  }
  if (product.pricing.paidFromUsdPerSeatMonth != null) {
    return `From $${product.pricing.paidFromUsdPerSeatMonth}/seat/mo`;
  }
  return "Contact vendor";
}
