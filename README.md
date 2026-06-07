# Small Team CRM Compare

Independent vertical site: **CRM comparisons for teams of 2–20**.  
Data + config first; Next.js app to be wired from [worldcup2026](https://github.com/lihealth/worldcup2026) site template.

## What's in this repo

| Path | Purpose |
|------|---------|
| `site.config.json` | Site identity, modules, AI news settings |
| `data/products.json` | 12 CRM products |
| `data/compares.json` | 6 launch compare pages + backlog |
| `docs/CONTENT_CALENDAR.md` | 30 days × 2 articles |

## Launch compare URLs (priority)

- `/compare/hubspot-crm-vs-pipedrive`
- `/compare/pipedrive-vs-zoho-crm`
- `/compare/hubspot-crm-vs-zoho-crm`
- `/compare/copper-vs-hubspot-crm`
- `/compare/close-vs-pipedrive`
- `/compare/freshsales-vs-hubspot-crm`

## Next steps

1. Push this repo to GitHub (see below).
2. Fork or extract Next.js shell from `worldcup2026` → map `teams` to `/products/[slug]`.
3. Deploy on Vercel; set `NEXT_PUBLIC_SITE_URL`, `DEEPSEEK_API_KEY`.
4. Verify pricing on vendor sites; update `lastVerifiedAt` in `data/products.json`.
5. Apply for affiliate programs (HubSpot, Pipedrive, Freshworks, Close).

## GitHub setup

Create an **empty** repository on GitHub (no README), then:

```bash
cd /Users/lihealth/Project/small-team-crm
git remote add origin https://github.com/lihealth/small-team-crm.git
git push -u origin main
```

Replace `lihealth/small-team-crm` with your org/name if different.

## Secrets (Vercel / GitHub Actions)

- `DEEPSEEK_API_KEY` — daily news generation
- `NEXT_PUBLIC_SITE_URL` — production URL
- `NEXT_PUBLIC_CONTACT_EMAIL` — contact page
- `REVALIDATE_SECRET` — optional ISR webhook

## Disclaimer

Not affiliated with any CRM vendor. Pricing in JSON is for planning — confirm on official sites before publishing.
