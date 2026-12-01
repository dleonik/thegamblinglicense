# thegamblinglicense.com

Static marketing and knowledge site for a gambling-licensing consultancy, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Structure

| Path | What it is |
|---|---|
| `src/data/jurisdictions.ts` | All jurisdiction data: regulator, licences, fees, tax, timeline, requirements, sources, `lastVerified` |
| `src/data/markets.ts` | The 5 market groups |
| `src/data/licenceTypes.ts` | Licence types, process steps, services |
| `src/data/site.ts` | Company details — contains **PLACEHOLDER** values to replace |
| `src/pages/` | Home, `/jurisdictions/` (+ one page per jurisdiction), `/markets/` (+ one per market), `/licence-types/`, `/regulators/`, `/how-it-works/`, `/contact/`, `/disclaimer/` |
| `docs/competitor-analysis.md` | Competitor analysis (UA) |
| `docs/research-summary.md` | Research summary by market and data caveats (UA) |

To add a jurisdiction, add an object to `jurisdictions.ts`; its page, table row, market page entry, regulator entry and finder entry are generated automatically.

## Deployment (Cloudflare Workers)

The site is served as static assets by a Cloudflare Worker (`wrangler.jsonc`, no Worker script).
CI/CD is in `.github/workflows/deploy.yml`:

| Event | What runs |
|---|---|
| Pull request | Build, `wrangler deploy --dry-run`, preview version with alias `pr-<number>` |
| Push to `main` | Build, then `wrangler deploy` to production |
| Manual (`workflow_dispatch`) | Same as push to `main` |

Required GitHub repository secrets (Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN` — API token created from the **Edit Cloudflare Workers** template
- `CLOUDFLARE_ACCOUNT_ID` — shown on the Workers & Pages overview in the Cloudflare dashboard

Manual deploy from a machine logged in with `npx wrangler login`:

```bash
npm run deploy
```

To serve the site on `thegamblinglicense.com`, add the domain as a zone in the same Cloudflare
account and uncomment `routes` in `wrangler.jsonc`.

## Before launch

- Replace placeholders in `src/data/site.ts` (email, messengers, legal entity, address).
- The contact form opens a pre-filled email (`mailto:`); connect a real form backend if needed.
- Re-verify figures marked “secondary” / “reported” with regulators and update `lastVerified`.
