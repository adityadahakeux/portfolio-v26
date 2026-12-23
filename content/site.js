// EVERYTHING ELSE ON THE HOMEPAGE — as data. Edit words here, not in components.

export const PERSON = {
  name: 'Aditya Dahake',
  role: 'Senior Product Designer',
  city: 'Mumbai',
  // Put a portrait in /public (e.g. /aditya.jpg) and set this path to show your face in the hero.
  photo: null,
  email: 'adityadahake.ux@gmail.com',
  mailto: 'mailto:adityadahake.ux@gmail.com?subject=Product%20Design%20Opportunity',
  linkedin: 'https://www.linkedin.com/in/aditya-dahake-888048122/',
  resume: '/resume.pdf',
  resumeName: 'Aditya_Dahake_Product_Designer.pdf',
};

export const COMPANIES = [
  { src: '/logos/ebixcash.png', m: '/logos/m/ebixcash.png', h: 33, alt: 'EBIXCash' },
  { src: '/logos/sapio.png', m: '/logos/m/sapio.png', h: 35, alt: 'Sapio Analytics' },
  { src: '/logos/dhi.png', m: '/logos/m/dhi.png', h: 46, alt: 'Dhi Technologies' },
  { src: '/logos/continuum.png', m: '/logos/m/continuum.png', h: 44, alt: 'Continuum AI' },
  { src: '/logos/troveez.png', m: '/logos/m/troveez.png', h: 26, alt: 'Troveez' },
  { src: '/logos/ministry-wordmark.png', m: '/logos/m/ministry.png', h: 54, alt: 'Ministry of Science and Technology' },
  { src: '/logos/axis.svg', m: '/logos/m/axis.png', h: 30, alt: 'Axis Bank' },
  { src: '/logos/canara.png', m: '/logos/m/canara.png', h: 46, alt: 'Canara Bank' },
  { src: '/logos/ahli.png', m: '/logos/m/ahli.png', h: 41, alt: 'Ahli Bank' },
  { src: '/logos/redgram.png', m: '/logos/m/redgram.png', h: 39, alt: 'Red Gram Wealth Management' },
  { src: '/logos/mysba.png', m: '/logos/m/mysba.png', h: 41, alt: 'Swavalambi Bharat Abhiyan' },
];

// How I work as the only designer on a product: no research team, no design
// team. Every stage below is something the case studies on this site show.
export const METHOD = [
  { no: '01', name: 'Learn the domain first', d: 'I sit with the relationship managers, the field agents, the recovery team, until their vocabulary is mine. With no research team, the people doing the work are the research.', tags: ['Stakeholder interviews', 'Domain immersion', 'Journey mapping'] },
  { no: '02', name: 'Map the system, not the screen', d: 'Sitemaps, task flows, and every unhappy path before any pixels. In finance the exception is the job, not the footnote: a failed OTP, a pending KYC partner, a pledge that never lands.', tags: ['IA', 'Task flows', 'State logic', 'Edge cases'] },
  { no: '03', name: 'Write the decision down', d: 'With no design review built in, I put the options, the trade-offs and the decision in writing, and product and engineering can challenge it before it is built.', tags: ['Options & trade-offs', 'Decision notes', 'Stakeholder review'] },
  { no: '04', name: 'Prototype before code changes', d: 'Low-fidelity first, then one clickable journey. The LAS revamp, all 17 screens, was agreed as a prototype before a line of code changed.', tags: ['Lo-fi wireframes', 'Hi-fi UI', 'Clickable prototypes'] },
  { no: '05', name: 'Check it against principles and people', d: 'A heuristic pass to catch what I am too close to see, then usability runs with the people who will use it. Real behaviour beats my opinion.', tags: ['Heuristic evaluation', 'Usability testing'] },
  { no: '06', name: 'Systematise, then ship', d: 'Components, tokens and a type scale, so the fiftieth screen still looks like the first. On MoneyWare One I ship many UI changes myself, through tightly scoped prompts in Claude Code, and read every diff.', tags: ['Design system', 'Design tokens', 'Design to code', 'QA'] },
];

// `use`: one line on what each tool is for in my work, shown when a visitor
// taps it in the toolkit (components/ToolBox.jsx).
export const TOOLS = [
  { name: 'Figma', logo: '/tools/figma.png', use: 'Where every screen, prototype and design system lives.' },
  { name: 'Miro', logo: '/tools/miro.png', use: 'Flows, journey maps and the messy thinking before Figma.' },
  { name: 'Claude', logo: '/tools/claude.png', use: 'Claude Code ships my UI changes on MoneyWare One, one scoped prompt at a time.' },
  { name: 'ChatGPT', logo: '/tools/chatgpt.png', use: 'A second opinion on copy, research questions and edge cases.' },
  { name: 'Cursor', logo: '/tools/cursor.png', use: 'Reading the code behind a screen before I change its design.' },
  { name: 'Jira', logo: '/tools/jira.png', use: 'Where design work meets the sprint: tickets, handoff, status.' },
  { name: 'Gemini Notebook', logo: '/tools/notebook.png', use: 'Turning long briefs and documents into something I can design from.' },
];

export const ARCHIVE = [
  { name: 'Enterprise Legal Case Management', logo: null, tag: 'Legal', domain: 'Legal Tech', year: '2023', insight: 'Domain vocabulary had to be learned before wireframing began. Case-state logic determined the architecture, not UI patterns.', meta: ['Legal operations', 'Web · case management'] },
  { name: 'Insure Efficient', logo: '/logos/insure.png', shot: '/archive/insure.jpg', url: 'insureefficient.com', tag: 'Insurance', domain: 'InsurTech', year: '2022', insight: 'Policy complexity belongs in the underwriting engine, not the user journey. Simplification was an architectural decision.', meta: ['Insurance · B2C + B2B', 'Web + mobile'] },
  { name: 'Samarth', video: 'h5Xekw8Yl8s', logo: '/logos/samarth.png', tag: 'Gov-Tech', domain: 'Gov-Tech · National scale', year: '2022', insight: 'A government recruitment and onboarding platform serving users meeting public digital infrastructure for the first time.', meta: ['Government · national', 'Web · public'] },
  { name: 'Sikho Kamana', logo: '/logos/sikho.png', shot: '/archive/sikho.jpg', url: 'sikhokamana.com', tag: 'Ed-Tech', domain: 'EdTech', year: '2021', insight: 'Skill platforms lose users after intent, not motivation. The friction lives after the decision, not before it.', meta: ['Education · mobile', 'iOS + Android'] },
];

export const ENGAGEMENTS = [
  {
    name: 'Troveez', kind: 'Creator platform · iOS & Android', status: 'Shipped', accent: '#F5333F', device: 'phone',
    line: 'A social platform where creators actually get paid: live shows, ticketed concerts, subscriptions and mid-stream tips, all settling into a wallet that lives inside the feed.',
    shots: ['/ventures/troveez-2.png', '/ventures/troveez-3.png', '/ventures/troveez-5.png', '/ventures/troveez-6.png'],
  },
  {
    name: 'MIDAS', kind: 'AI platform · B2B web', status: 'Shipped', accent: '#4F6BF7', device: 'browser',
    line: 'Describe the software you need and the platform generates it. I designed the operator console behind that: repository generation tracked across models, iteration counts, and customer-wise reporting for every tenant.',
    shots: ['/ventures/midas-1.png', '/ventures/midas-2.png'],
  },
  {
    name: 'CyberLensAI', kind: 'Security operations · in build', status: 'In build', accent: '#1F9D55', device: 'none',
    line: 'A security operations workspace for analysts working live incidents. In active build. More when it ships.',
    shots: [],
  },
];

export const ANSWERS = [
  { q: 'What is Aditya working on now?', a: 'At EBIXCash he designs enterprise financial products: wealth management, custody and loan-against-securities, used by relationship managers serving high-net-worth clients. He also builds and maintains design systems for web and tablet.', go: { label: 'Open the EBIXCash work', href: '/work/moneyware-one' } },
  { q: 'Which domains has he designed for?', a: 'Fintech and wealth, field-force operations, government platforms, HR, insurance, debt recovery, legal, IoT and ed-tech, across web, iOS and Android.', go: { label: 'See the archive', href: '/#archive' } },
  { q: 'Has he built design systems?', a: 'Yes. At EBIXCash he builds and maintains scalable design systems for web and tablet, keeping financial products consistent across teams.' },
  { q: 'How does he work with product and engineering?', a: 'He works from research to high-fidelity prototypes, collaborates closely with product managers and developers, and runs usability tests to iterate on real behaviour.', go: { label: 'See his method', href: '/#method' } },
  { q: 'Which tools does he use?', a: 'Figma (components, auto layout, prototyping), Adobe XD, Photoshop and Illustrator.' },
  { q: 'Is he open to new roles?', a: 'Yes. He is based in Mumbai and open to product design roles. Email is the fastest way to reach him.' },
];

// THE JOURNEY — shown as an Indian Railways departures board.
// One row per station. Keep `station` short and in capitals; it is flipped
// letter by letter. `href` makes the row open the related case study.
export const JOURNEY = [
  { station: 'YAVATMAL', mr: 'यवतमाळ', logo: null, years: '—', what: 'Where it started', status: 'Origin', href: null },
  { station: 'DHI TECHNOLOGIES', mr: 'धी टेक्नॉलॉजीज', logo: '/logos/dhi.png', years: '2023', what: 'IoT · smart homes and offices (INDHI)', status: 'Departed', href: '/work/indhi' },
  { station: 'SAPIO ANALYTICS', mr: 'सॅपिओ ॲनालिटिक्स', logo: '/logos/sapio.png', years: '2023–25', what: 'Field force, credit, gov-tech (ARC · TruMac · SAKSHAM)', status: 'Departed', href: '/work/arc' },
  { station: 'EBIXCASH', mr: 'ईबिक्सकॅश', hi: 'ईबिक्सकैश', logo: '/logos/ebixcash.png', years: '2025–now', what: 'Wealth, custody and lending (MoneyWare One · LAS)', status: 'On platform', href: '/work/moneyware-one', now: true },
];
