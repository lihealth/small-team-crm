import { readFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const configPath = join(__dirname, "../../site.config.json");

let cached;

export function loadSiteConfig() {
  if (cached) return cached;
  if (!existsSync(configPath)) {
    throw new Error(`Missing site.config.json at ${configPath}`);
  }
  cached = JSON.parse(readFileSync(configPath, "utf8"));
  return cached;
}

export function getNewsScheduleFromConfig() {
  const cfg = loadSiteConfig();
  const news = cfg.content?.news ?? {};
  const event = cfg.event ?? {};
  return {
    enabled: news.enabled !== false,
    articlesPerDay: Number(news.articlesPerDay ?? 2),
    generationStart: event.newsGenerationStart ?? event.startDate,
    generationEnd: event.newsGenerationEnd ?? event.endDate,
    aiContext: news.aiContext ?? "",
    vertical: cfg.vertical,
    siteId: cfg.id,
    domain: cfg.brand?.domain,
    dataPaths: cfg.data ?? {},
  };
}

export function resolveDataPath(relativePath, cfg = loadSiteConfig()) {
  const fromConfig =
    Object.values(cfg.data ?? {}).find((v) => v === relativePath) ?? relativePath;
  return join(__dirname, "../..", fromConfig ?? relativePath);
}
