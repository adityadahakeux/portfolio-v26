// ROLES — who is visiting, and what they should see first.
//
// Picking a role in the opening conversation re-orders the work index,
// lights up the matching parts of the system map, and shows a short reply.
// Every fact here comes from the résumé or the case studies on this site.
// Edit the words freely; keep the facts true.
//
// The same roles power "application links": adityadahake.com/for/<id>
// opens the site already set up for that role.

// Project slugs, in their default order. Must match content/work.js.
export const DEFAULT_ORDER = ['moneyware-one', 'las', 'arc', 'indhi', 'trumac'];

// Shipped work that sits under the main list, not in it (smaller scope).
// Their case-study pages stay live; they are linked from "More shipped work".
export const MORE_WORK = ['saksham', 'securedebt'];

// Domains drawn on the system map in the opening.
export const NODES = [
  // inner ring: the products I design now (bigger, closest to my name)
  { id: 'wealth', where: 'MoneyWare One, the wealth platform at EBIXCash',  label: 'Wealth management',        x: 26, y: 26, ring: 1 },
  { id: 'custody', where: 'Custody products at EBIXCash', label: 'Custody',                  x: 74, y: 24, ring: 1 },
  { id: 'las', where: 'The Digital LAS revamp at EBIXCash',     label: 'Loan against securities',  x: 76, y: 70, ring: 1 },
  { id: 'bank', where: 'Relationship-manager dashboards in MoneyWare One',    label: 'Banking dashboards',       x: 24, y: 72, ring: 1 },
  // outer ring: the skills behind them
  { id: 'systems', where: 'Design systems for web and tablet', label: 'Design systems',     x: 50, y: 4,  ring: 2 },
  { id: 'flows', where: 'ARC field workflows · the LAS journey',   label: 'Complex workflows',  x: 94, y: 40, ring: 2 },
  { id: 'mobile', where: 'TruMac and the ARC field app',  label: 'Mobile apps',        x: 90, y: 92, ring: 2 },
  { id: 'testing', where: 'Usability runs on every project', label: 'Usability testing',  x: 50, y: 97, ring: 2 },
  { id: 'code', where: 'Shipping MoneyWare One UI changes in code',    label: 'Prototyping in code', x: 8, y: 93, ring: 2 },
  { id: 'field', where: 'ARC, for 28,000+ field agents',   label: 'Field-force apps',   x: 6,  y: 42, ring: 2 },
];

export const ROLES = [
  {
    id: 'fintech',
    chip: 'Fintech & wealth',
    ask: "I'm hiring for fintech and wealth.",
    order: ['moneyware-one', 'las', 'trumac', 'arc', 'indhi'],
    nodes: ['wealth', 'custody', 'las', 'bank', 'systems', 'flows'],
    briefing: [
      'Good fit. At EBIXCash I design wealth management, custody and loan-against-securities products for relationship managers and their high-net-worth clients.',
      'Before that, TruMac: GST and shop verification that unlocks a revolving credit line for construction merchants.',
    ],
  },
  {
    id: 'enterprise',
    chip: 'Enterprise SaaS',
    ask: "I'm hiring for enterprise SaaS.",
    order: ['arc', 'moneyware-one', 'las', 'indhi', 'trumac'],
    nodes: ['bank', 'systems', 'flows', 'field', 'code', 'testing'],
    briefing: [
      'ARC is a workforce operating system for field teams, from onboarding to payout, adopted by BMC Mumbai and KBZ Bank Malaysia.',
      'At EBIXCash I build and maintain design systems for web and tablet across financial products.',
    ],
  },
  {
    id: 'operations',
    chip: 'Operations & gov-tech',
    ask: "I'm hiring for operations or gov-tech.",
    order: ['arc', 'moneyware-one', 'las', 'indhi', 'trumac'],
    nodes: ['field', 'flows', 'bank', 'mobile', 'testing'],
    briefing: [
      'I design for people working under real constraints: field agents logging proof from the road in ARC, and first-time users of government platforms.',
      'For SAKSHAM, a Government of India livelihood programme, I designed the candidate side: a job portal for people the internet was never designed for.',
    ],
  },
  {
    id: 'mobile',
    chip: 'Mobile & marketplaces',
    ask: "I'm hiring for mobile and marketplaces.",
    order: ['trumac', 'indhi', 'las', 'moneyware-one', 'arc'],
    nodes: ['mobile', 'las', 'flows', 'testing', 'code'],
    briefing: [
      'TruMac is a mobile procurement app where a verified merchant can buy on credit, repay, and earn credits by referring others.',
      'INDHI spans 300+ screens across web, Android and iOS for controlling and automating homes and offices.',
    ],
  },
  {
    id: 'exploring',
    chip: 'Just looking',
    ask: 'Just looking around.',
    order: DEFAULT_ORDER,
    nodes: [],
    briefing: [
      'Welcome. Start with the current work at EBIXCash, then three deep case studies: ARC, INDHI and TruMac.',
    ],
  },
];

export const roleById = (id) => ROLES.find((r) => r.id === id) || null;
