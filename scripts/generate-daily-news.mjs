/**
 * Generate daily CRM articles via DeepSeek.
 *
 *   node scripts/generate-daily-news.mjs
 *   NEWS_DATE=2026-06-08 node scripts/generate-daily-news.mjs
 *   DRY_RUN=1 node scripts/generate-daily-news.mjs
 */
import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { createDeepSeekClient, loadEnvLocal } from "./lib/deepseek-client.mjs";
import {
  ARTICLES_PER_DAY,
  SEASON_END,
  buildNewsContext,
  easternDateString,
  existingSlugs,
  loadGeneratedFile,
  NEWS_GENERATION_ENABLED,
} from "./lib/news-context.mjs";
import { getNewsScheduleFromConfig } from "./lib/site-config.mjs";
import { pickNewsImage } from "./lib/news-image-pool.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const generatedPath = join(projectRoot, "data/news-articles-generated.json");
const cacheDir = join(projectRoot, ".cache/daily-news");

loadEnvLocal(projectRoot);

const NEWS_DATE = process.env.NEWS_DATE?.trim() || easternDateString();
const FORCE = process.env.FORCE === "1";
const DRY_RUN = process.env.DRY_RUN === "1";

const GENERATION_SYSTEM = `You write daily buyer guides and analysis for a CRM comparison site (small teams of 2–20).
Output ONLY valid JSON: { "articles": [ ... ] }

Each article object MUST include:
- slug_suffix: lowercase kebab-case, max 40 chars (no date prefix)
- category: one of "preview" | "guide" | "analysis" | "recap"
- image_hint: one of "saas" | "pipeline" | "pricing" | "team" | "integration" | "mobile"
- title: { "zh": string, "en": string, "zh-Hant": string }
- excerpt: { "zh": string, "en": string, "zh-Hant": string }
- body: { "zh": string[], "en": string[] } — 5-7 paragraphs each, same count
- sources: string[] (2-4 labels like "HubSpot pricing page" — no fake URLs required)

Writing rules:
- Educational buyer-guide tone for founders and small sales teams.
- NEVER invent exact pricing, seat limits, or feature availability — say "verify on official pricing page".
- Do NOT write fake product release news or earnings — write scenario guides, comparisons, checklists.
- Include 2-4 internal markdown links per article as [label](/path).
- Use **bold** sparingly.
- Do NOT repeat topics from existingTitles.
- Last paragraph: affiliate disclosure + not affiliated with vendors.
- zh-Hant titles/excerpts should be proper Traditional Chinese, not copied from zh.`;

function slugifySuffix(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

function uniqueSlug(dateStr, suffix, slugs) {
  const base = `${dateStr.replace(/-/g, "")}-${slugifySuffix(suffix)}`;
  if (!slugs.has(base)) return base;
  for (let i = 2; i < 20; i += 1) {
    const candidate = `${base}-${i}`;
    if (!slugs.has(candidate)) return candidate;
  }
  throw new Error(`Could not allocate unique slug for ${suffix}`);
}

function validateArticle(raw, index) {
  const required = ["slug_suffix", "category", "image_hint", "title", "excerpt", "body", "sources"];
  for (const key of required) {
    if (raw[key] == null) throw new Error(`Article ${index}: missing ${key}`);
  }
  const cats = new Set(["preview", "guide", "analysis", "recap"]);
  if (!cats.has(raw.category)) throw new Error(`Article ${index}: invalid category ${raw.category}`);
  if (!Array.isArray(raw.body.zh) || !Array.isArray(raw.body.en)) {
    throw new Error(`Article ${index}: body must have zh and en arrays`);
  }
  for (const lang of ["zh", "en", "zh-Hant"]) {
    if (!raw.title[lang]?.trim() || !raw.excerpt[lang]?.trim()) {
      throw new Error(`Article ${index}: missing title/excerpt for ${lang}`);
    }
  }
}

async function main() {
  if (!NEWS_GENERATION_ENABLED) {
    console.log("News generation disabled in site.config.json");
    return;
  }

  if (NEWS_DATE > SEASON_END) {
    console.log(`Past season end (${SEASON_END}); skipping generation.`);
    return;
  }

  const store = loadGeneratedFile();
  const logged = store.generation_log[NEWS_DATE];
  if (logged?.length >= ARTICLES_PER_DAY && !FORCE) {
    console.log(`Already generated ${logged.length} article(s) for ${NEWS_DATE}; skipping.`);
    return;
  }

  const ctx = buildNewsContext(NEWS_DATE);
  const slugs = existingSlugs();
  const usedSrcs = new Set(store.articles.map((a) => a.image?.src).filter(Boolean));

  const { chatJson } = createDeepSeekClient({
    cacheDir,
    delayMs: Number(process.env.TRANSLATE_DELAY_MS ?? 900),
    force: FORCE,
    dryRun: DRY_RUN,
  });

  const userPayload = {
    publishDate: NEWS_DATE,
    articlesRequired: ARTICLES_PER_DAY,
    siteContext: getNewsScheduleFromConfig().aiContext,
    vertical: ctx.vertical,
    domain: ctx.domain,
    products: ctx.products,
    compares: ctx.compares,
    existingTitles: ctx.existingTitles,
    internalLinksHint: ctx.siteLinks,
  };

  console.log(
    `Generating ${ARTICLES_PER_DAY} article(s) for ${NEWS_DATE}${DRY_RUN ? " [dry-run]" : ""}`,
  );

  const response = await chatJson(
    GENERATION_SYSTEM,
    JSON.stringify(userPayload, null, 2),
    `daily-news-crm-${NEWS_DATE}-${ARTICLES_PER_DAY}`,
  );

  if (DRY_RUN) {
    console.log("Dry-run complete.");
    return;
  }

  const drafts = response?.articles;
  if (!Array.isArray(drafts) || drafts.length < ARTICLES_PER_DAY) {
    throw new Error(`Expected ${ARTICLES_PER_DAY} articles, got ${drafts?.length ?? 0}`);
  }

  const newArticles = [];
  const newSlugs = [];

  for (let i = 0; i < ARTICLES_PER_DAY; i += 1) {
    const raw = drafts[i];
    validateArticle(raw, i + 1);
    const slug = uniqueSlug(NEWS_DATE, raw.slug_suffix, slugs);
    slugs.add(slug);

    const image = pickNewsImage({
      hint: raw.image_hint,
      usedSrcs,
      slug,
    });
    usedSrcs.add(image.src);

    newArticles.push({
      slug,
      publishedAt: NEWS_DATE,
      category: raw.category,
      image,
      title: {
        zh: raw.title.zh.trim(),
        en: raw.title.en.trim(),
        "zh-Hant": raw.title["zh-Hant"].trim(),
      },
      excerpt: {
        zh: raw.excerpt.zh.trim(),
        en: raw.excerpt.en.trim(),
        "zh-Hant": raw.excerpt["zh-Hant"].trim(),
      },
      body: {
        zh: raw.body.zh.map((p) => p.trim()),
        en: raw.body.en.map((p) => p.trim()),
      },
      sources: raw.sources.map((s) => s.trim()).filter(Boolean),
    });
    newSlugs.push(slug);
    console.log(`  + ${slug} [${raw.category}]`);
  }

  if (FORCE && logged?.length) {
    store.articles = store.articles.filter((a) => !logged.includes(a.slug));
  }

  store.articles.push(...newArticles);
  store.generation_log[NEWS_DATE] = newSlugs;
  store.updated_at = new Date().toISOString();

  writeFileSync(generatedPath, JSON.stringify(store, null, 2));
  console.log(`Saved ${newArticles.length} article(s) → data/news-articles-generated.json`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
