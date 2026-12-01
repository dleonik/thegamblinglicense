import type { Market } from './types';

export const markets: Market[] = [
  {
    id: 'offshore',
    name: 'International & offshore licences',
    short: 'Offshore',
    intro:
      'Licences issued by small jurisdictions that let an operator serve many countries from one authorisation. Lowest entry cost and fastest route to launch, but weaker recognition with banks, payment providers and Tier-1 suppliers.',
    logic:
      'Best used as a first licence for markets that have no local licensing regime of their own. They do not make it legal to serve countries that require a national licence (the UK, most of the EU, regulated US states, Ontario, Brazil and so on).',
  },
  {
    id: 'eu-hubs',
    name: 'European & Crown Dependency hubs',
    short: 'Tier-1 hubs',
    intro:
      'Well-established regulators (Malta, Isle of Man, Gibraltar) whose licences are recognised by banks, PSPs, game studios and auditors worldwide. Higher cost, real substance and full compliance programmes are expected.',
    logic:
      'A hub licence is a quality signal and a base for international B2C and B2B business. It is not a passport: most EU states and the UK still require their own national licence for local players.',
  },
  {
    id: 'europe-national',
    name: 'European national markets',
    short: 'Europe (national)',
    intro:
      'Point-of-consumption regimes: the licence covers players in that country only. Each market has its own taxes, technical integration with state systems, self-exclusion registers and advertising rules.',
    logic:
      'Required to legally target players in that country. Cost is driven mostly by gaming tax and compliance burden rather than by the licence fee itself.',
  },
  {
    id: 'americas',
    name: 'Americas',
    short: 'Americas',
    intro:
      'State- and province-level regulation in North America, and a new federal regime in Brazil. High fees, strict suitability checks and, in some cases, mandatory local partners.',
    logic:
      'Each US state and Canadian province is a separate market. Brazil introduced federal authorisations in 2025, but the regime is currently unstable (see the Brazil page).',
  },
  {
    id: 'asia-me',
    name: 'Asia & Middle East',
    short: 'Asia & ME',
    intro:
      'Selective, domestic-focused regimes. The Philippines closed its offshore (POGO) licensing and now licenses domestic online gaming only; the UAE opened a federal commercial gaming regulator with very limited licence numbers.',
    logic:
      'Entry is by selective process or local partnership. Not suitable for operators looking for a quick international licence.',
  },
];

export const marketById = Object.fromEntries(markets.map((m) => [m.id, m])) as Record<Market['id'], Market>;
