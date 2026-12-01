export type MarketId = 'offshore' | 'eu-hubs' | 'europe-national' | 'americas' | 'asia-me';

export type Status = 'open' | 'selective' | 'restricted' | 'suspended' | 'disputed';

/** How the figures on a page were checked. */
export type Confidence = 'regulator' | 'mixed' | 'secondary';

export interface Fee {
  label: string;
  value: string;
  note?: string;
}

export interface Source {
  title: string;
  url: string;
  /** true when the source is the regulator, the statute or a government body */
  official?: boolean;
}

export interface Jurisdiction {
  slug: string;
  name: string;
  /** short code shown as a badge (ISO country code, or province/state/regulator code) */
  code: string;
  market: MarketId;
  tier: 'Tier 1' | 'Tier 2' | 'Offshore' | 'National';
  /** multi-market (.com) or point-of-consumption (domestic players only) */
  model: 'multi-market' | 'domestic';
  status: Status;
  statusNote?: string;
  regulator: { name: string; abbr?: string; url: string };
  law: string;
  summary: string;
  licences: { name: string; scope: string }[];
  b2c: boolean;
  b2b: boolean;
  fees: Fee[];
  /** indicative regulator-side cost bucket used for filters: 1 = low … 4 = very high */
  costLevel: 1 | 2 | 3 | 4;
  tax: string;
  timeline: string;
  /** indicative months to licence, used for filtering */
  timelineMonths: [number, number] | null;
  requirements: {
    entity: string;
    capital: string;
    people: string;
    aml: string;
    technical: string;
    responsibleGambling: string;
  };
  marketAccess: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  confidence: Confidence;
  sources: Source[];
  lastVerified: string;
}

export interface Market {
  id: MarketId;
  name: string;
  short: string;
  intro: string;
  logic: string;
}
