import { createHash } from "crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

export function loadEnvLocal(root) {
  const path = join(root, ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

export function parseJsonResponse(raw) {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(body);
}

export function createDeepSeekClient({
  cacheDir,
  delayMs = 800,
  force = false,
  dryRun = false,
}) {
  const API_KEY = process.env.DEEPSEEK_API_KEY;
  const BASE_URL = (process.env.DEEPSEEK_BASE_URL ?? "https://api.deepseek.com").replace(
    /\/$/,
    "",
  );
  const MODEL = process.env.DEEPSEEK_MODEL ?? "deepseek-chat";

  function cacheKey(tag, text) {
    return createHash("sha256").update(`${tag}\n${text}`).digest("hex");
  }

  function readCache(key) {
    const p = join(cacheDir, `${key}.json`);
    if (!existsSync(p)) return null;
    try {
      return JSON.parse(readFileSync(p, "utf8"));
    } catch {
      return null;
    }
  }

  function writeCache(key, value) {
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(join(cacheDir, `${key}.json`), JSON.stringify(value, null, 2));
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function chatJson(system, user, cacheTag) {
    const key = cacheKey(cacheTag, user);
    const cached = readCache(key);
    if (cached && !force) return cached;

    if (dryRun) {
      console.log(`[dry-run] ${cacheTag}`);
      return null;
    }
    if (!API_KEY) throw new Error("DEEPSEEK_API_KEY missing");

    let res;
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        res = await fetch(`${BASE_URL}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
          body: JSON.stringify({
            model: MODEL,
            temperature: 0.35,
            response_format: { type: "json_object" },
            messages: [
              { role: "system", content: system },
              { role: "user", content: user },
            ],
          }),
        });
        if (res.ok) break;
        const err = await res.text();
        if (res.status === 429 && attempt < 4) {
          await sleep(2500 * attempt);
          continue;
        }
        throw new Error(`DeepSeek ${res.status}: ${err.slice(0, 400)}`);
      } catch (e) {
        if (attempt === 4) throw e;
        await sleep(2000 * attempt);
      }
    }

    const json = await res.json();
    const content = json.choices?.[0]?.message?.content?.trim() ?? "";
    if (!content) throw new Error(`Empty response: ${cacheTag}`);

    const parsed = parseJsonResponse(content);
    writeCache(key, parsed);
    await sleep(delayMs);
    return parsed;
  }

  return { chatJson, API_KEY };
}
