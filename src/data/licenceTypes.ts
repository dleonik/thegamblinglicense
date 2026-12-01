export interface LicenceType {
  id: string;
  name: string;
  who: string;
  what: string;
  examples: string[];
  notes: string;
}

export const licenceTypes: LicenceType[] = [
  {
    id: 'b2c',
    name: 'B2C operator licence',
    who: 'Brands that take bets or wagers from players.',
    what: 'Authorises running an online casino, sportsbook, poker room, bingo or lottery for end users. Usually the most demanding licence: player funds, KYC, responsible gambling, marketing rules.',
    examples: ['Curaçao B2C licence', 'MGA Gaming Service Licence', 'UKGC remote casino operating licence', 'Kahnawà:ke CPA'],
    notes: 'Some regulators issue one licence for all verticals; others split casino, betting and poker.',
  },
  {
    id: 'b2b',
    name: 'B2B supplier licence',
    who: 'Platform providers, game studios, aggregators, RNG and back-office providers.',
    what: 'Authorises supplying critical gaming software or services to licensed operators. Increasingly required as regulators extend oversight to the supply chain.',
    examples: ['MGA Critical Gaming Supply Licence', 'Curaçao B2B licence', 'UKGC gaming software licence', 'Ontario supplier registration'],
    notes: 'Supplier licensing became mandatory in several jurisdictions in 2025–2026 (e.g. Curaçao).',
  },
  {
    id: 'multi-vs-domestic',
    name: 'Multi-market (.com) vs domestic (point-of-consumption)',
    who: 'Every operator deciding where to target players.',
    what: 'A multi-market licence (Curaçao, Malta, Isle of Man…) is used to serve players in countries with no licensing regime of their own. A domestic licence (UK, Sweden, Germany, Ontario…) is required to serve players in that specific country and is valid only there.',
    examples: ['Malta + UK + Sweden for a European group', 'Curaçao for unregulated international markets'],
    notes: 'Serving a country that requires a domestic licence without one is unlawful regardless of any offshore licence held.',
  },
  {
    id: 'sublicence',
    name: 'Sub-licence & network licences',
    who: 'Operators running on a platform or network that holds a parent licence.',
    what: 'A lighter authorisation tied to a parent licence. Curaçao abolished master/sub-licences under the LOK reform; the Isle of Man still offers sub-licences and network services licences.',
    examples: ['Isle of Man sub-licence', 'Legacy Curaçao sub-licences (now replaced)'],
    notes: 'If the parent licence is lost, the sub-licence usually falls with it.',
  },
  {
    id: 'white-label',
    name: 'White label (no own licence)',
    who: 'New brands launching quickly on a provider’s licence and platform.',
    what: 'The brand operates under the provider’s licence through a commercial agreement. Fast and cheap, but the brand does not control the licence, and regulators increasingly require white-label partners to be disclosed or separately approved.',
    examples: ['Turnkey platform white label'],
    notes: 'A common first step before applying for an own licence; check whether the target regulator still allows it.',
  },
  {
    id: 'personal',
    name: 'Personal / key-person licences',
    who: 'Directors, UBOs and holders of key functions.',
    what: 'Individual approvals for people in control of a licensee: compliance, AML (MLRO), finance, technology, responsible gambling.',
    examples: ['UKGC personal management licence', 'MGA key function certificate', 'Kahnawà:ke Key Person Permit'],
    notes: 'Key-person approval can be the longest part of an application — prepare CVs, background checks and source-of-wealth evidence early.',
  },
  {
    id: 'vertical',
    name: 'Vertical-specific licences',
    who: 'Operators in one product category.',
    what: 'Separate licences for casino, sports betting, poker, bingo, lottery, skill games or fantasy sports, each with its own rules and taxes.',
    examples: ['Germany: virtual slots vs online poker vs sports betting', 'Sweden: online casino vs betting'],
    notes: 'Multi-vertical operators may need several licences in the same country.',
  },
  {
    id: 'land-based',
    name: 'Land-based & hybrid',
    who: 'Casino, betting-shop and slot-hall operators.',
    what: 'Premises licences and machine permits. Some countries (e.g. US states, the Philippines) tie online licences to land-based partners.',
    examples: ['New Jersey: online casino through an Atlantic City licensee'],
    notes: 'Out of scope for most of our clients, but relevant where online access depends on a land-based partner.',
  },
];

export const processSteps = [
  {
    title: 'Discovery & licence strategy',
    text: 'We map your product, target countries, budget and timeline, then recommend the licence (or combination) that fits — including which markets you must not target.',
    duration: '1–2 weeks',
  },
  {
    title: 'Corporate structure & substance',
    text: 'Company formation, registered office, local directors and key-function holders, bank and PSP pre-checks where needed.',
    duration: '2–6 weeks',
  },
  {
    title: 'Application pack',
    text: 'Business plan, financial projections, AML/CFT and responsible-gambling policies, terms and conditions, technical documentation, personal declarations.',
    duration: '3–6 weeks',
  },
  {
    title: 'Submission & regulator Q&A',
    text: 'We file the application and manage every request for information, interview and due-diligence round with the regulator.',
    duration: 'Depends on regulator',
  },
  {
    title: 'Technical certification & go-live',
    text: 'Game and RNG certification, system audits, integration with state systems (self-exclusion, monitoring) where required.',
    duration: '2–8 weeks',
  },
  {
    title: 'Ongoing compliance',
    text: 'Renewals, regulatory reporting, policy updates, audits, key-person changes and market expansion.',
    duration: 'Ongoing',
  },
];

export const services = [
  { title: 'Licence strategy', text: 'Independent comparison of jurisdictions for your product, budget and target markets.' },
  { title: 'Licence applications', text: 'Full preparation and filing of B2C and B2B applications, through to grant.' },
  { title: 'Company formation & substance', text: 'Incorporation, local directors, registered office, key-function staffing.' },
  { title: 'AML & compliance', text: 'AML/CFT frameworks, KYC procedures, responsible-gambling policies, MLRO support.' },
  { title: 'Technical compliance', text: 'Coordination of game/RNG certification, system audits and integrations with state systems.' },
  { title: 'Banking & payments', text: 'Introductions and documentation for banks and payment providers that accept gaming licences.' },
  { title: 'Renewals & ongoing support', text: 'Regulatory reporting, renewals, changes of control and audits.' },
  { title: 'Multi-market expansion', text: 'Adding national licences (UK, EU, Canada and others) as you grow.' },
];
