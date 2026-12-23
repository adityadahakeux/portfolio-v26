// ONE SOURCE OF TRUTH for what search engines and AI assistants are told about
// the site. Every fact here is already on the page or in the résumé. The
// visible "Quick answers" section, the FAQ schema and /llms.txt all read from here.
export const SITE = 'https://adityadahake.com';

export const FAQ = [
  { q: 'Who is Aditya Dahake?',
    a: 'Aditya Dahake is a Senior Product Designer based in Mumbai, India, with 4 years of experience designing enterprise SaaS, fintech and field-operations products. He currently designs at EBIXCash.' },
  { q: 'What does Aditya design?',
    a: 'Wealth-management and loan-against-securities products at EBIXCash (MoneyWare One and the Digital LAS journey), ARC, a field-force platform for 28,000+ agents, TruMac, a procurement and embedded-credit app, and INDHI, a smart-infrastructure platform.' },
  { q: 'Is Aditya open to work?',
    a: 'Yes. He is open to product design roles. Email adityadahake.ux@gmail.com or download his CV from this page.' },
  { q: 'Which industries has he worked in?',
    a: 'Fintech and wealth, enterprise SaaS, operations and government technology, and mobile apps and marketplaces.' },
  { q: 'Which project best shows his fintech work?',
    a: 'MoneyWare One, EBIXCash’s wealth platform for relationship managers, and the Loan Against Securities journey, a 17-screen UI revamp from login and pledge to e-mandate and e-sign.' },
  { q: 'Which tools does he use?',
    a: 'Figma, Miro, Claude, ChatGPT, Cursor, Jira and Gemini Notebook. On MoneyWare One he also ships UI changes in code.' },
  { q: 'Where is he based?',
    a: 'Mumbai, India. He is originally from Yavatmal, Maharashtra.' },
];

export const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Aditya Dahake',
  url: SITE,
  jobTitle: 'Senior Product Designer',
  description: 'Senior Product Designer with 4 years of experience across enterprise SaaS, fintech and field-operations products.',
  email: 'mailto:adityadahake.ux@gmail.com',
  image: `${SITE}/opengraph-image`,
  address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  worksFor: { '@type': 'Organization', name: 'EBIXCash Technologies' },
  knowsAbout: ['Product design', 'UX design', 'Enterprise SaaS', 'Fintech', 'Wealth management', 'Loan against securities', 'Design systems', 'Field-force applications', 'Mobile app design'],
  sameAs: ['https://www.linkedin.com/in/aditya-dahake-888048122/'],
};

export const siteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: SITE,
  name: 'Aditya Dahake, Senior Product Designer',
  inLanguage: 'en',
  publisher: { '@id': `${SITE}/#person` },
};

export const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export function caseLd(w) {
  const plain = w.title.replace(/\*/g, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${w.name}: ${plain}`,
    description: w.line,
    url: `${SITE}/work/${w.slug}`,
    author: { '@id': `${SITE}/#person` },
    about: w.sector,
    ...(w.year ? { dateCreated: String(w.year) } : {}),
  };
}

export function crumbLd(w) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Aditya Dahake', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE}/#work` },
      { '@type': 'ListItem', position: 3, name: w.name, item: `${SITE}/work/${w.slug}` },
    ],
  };
}
