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
`wrangler.jsonc` has `build.command`, so every `wrangler deploy` builds the site first.

**Deploys: Cloudflare Workers Builds.** The GitHub repository is connected to the Worker in the
Cloudflare dashboard; each push to `main` is built and deployed by Cloudflare (deploy command
`npx wrangler deploy`, no separate build command needed).

**CI: GitHub Actions** (`.github/workflows/deploy.yml`) runs `npm ci` and `wrangler deploy --dry-run`
on every push and pull request.

Switching deploys to GitHub Actions instead: disconnect Workers Builds, add repository secrets
`CLOUDFLARE_API_TOKEN` (token from the **Edit Cloudflare Workers** template) and
`CLOUDFLARE_ACCOUNT_ID`, and set the repository variable `DEPLOY_VIA_GITHUB=true`. The workflow
then deploys `main` and uploads `pr-<number>` preview versions for pull requests.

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
