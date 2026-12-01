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

## Before launch

- Replace placeholders in `src/data/site.ts` (email, messengers, legal entity, address).
- The contact form opens a pre-filled email (`mailto:`); connect a real form backend if needed.
- Re-verify figures marked “secondary” / “reported” with regulators and update `lastVerified`.
