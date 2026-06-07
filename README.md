# Small Team CRM Compare

Independent vertical site: **CRM comparisons for teams of 2–20**.

**Live stack:** Next.js 16 + next-intl + Tailwind 4. Data-driven product/compare pages with daily AI news generation.

## What's in this repo

| Path | Purpose |
|------|---------|
| `site.config.json` | Site identity, modules, AI news settings |
| `data/products.json` | 12 CRM products |
| `data/compares.json` | 6 launch compare pages + backlog |
| `docs/CONTENT_CALENDAR.md` | 30 days × 2 articles |
| `app/` | Next.js App Router (en / zh / zh-Hant) |
| `scripts/generate-daily-news.mjs` | DeepSeek daily article pipeline |

## Local dev

```bash
npm install
cp .env.example .env.local   # add DEEPSEEK_API_KEY for news generation
npm run dev                  # http://localhost:3000/en
npm run build
```

## Daily news

```bash
# Requires DEEPSEEK_API_KEY in .env.local or environment
npm run news:generate
NEWS_DATE=2026-06-08 FORCE=1 npm run news:generate
DRY_RUN=1 npm run news:generate
```

GitHub Actions workflow `.github/workflows/daily-news.yml` runs at 13:00 UTC (≈ 09:00 US Eastern). Add `DEEPSEEK_API_KEY` to repository secrets.

## Deploy (Vercel)

1. Import `lihealth/small-team-crm` on Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` — production URL
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `DEEPSEEK_API_KEY` — only if running news from Vercel (optional; prefer GitHub Actions)
3. Deploy; root directory is the repo root (not a `web/` subfolder)

## Launch compare URLs

- `/compare/hubspot-crm-vs-pipedrive`
- `/compare/pipedrive-vs-zoho-crm`
- `/compare/hubspot-crm-vs-zoho-crm`
- `/compare/copper-vs-hubspot-crm`
- `/compare/close-vs-pipedrive`
- `/compare/freshsales-vs-hubspot-crm`

## Remaining launch tasks

1. Verify pricing on vendor sites; update `lastVerifiedAt` in `data/products.json`
2. Apply for affiliate programs (HubSpot, Pipedrive, Freshworks, Close)
3. Add `DEEPSEEK_API_KEY` to GitHub repo secrets for daily news

## Disclaimer

Not affiliated with any CRM vendor. Pricing in JSON is for planning — confirm on official sites before publishing.
