import FullDeck from '@/components/FullDeck';

// MoneyWare One opens as a full-page interactive presentation.
// The deck files live in /public/decks/moneyware-one/.

export const metadata = {
  alternates: { canonical: '/work/moneyware-one' },
  title: 'MoneyWare One — a wealth platform, redesigned from the inside · Aditya Dahake',
  description: 'Case study: redesigning MoneyWare One, EBIXCash’s wealth-management platform, and shipping UI changes in code.',
  openGraph: { title: 'MoneyWare One — a wealth platform, redesigned from the inside', description: 'Case study by Aditya Dahake: redesigning EBIXCash’s wealth-management platform, and shipping UI changes in code.', url: '/work/moneyware-one', type: 'article' },
  twitter: { card: 'summary_large_image', title: 'MoneyWare One — a wealth platform, redesigned from the inside', description: 'Case study by Aditya Dahake: redesigning EBIXCash’s wealth-management platform, and shipping UI changes in code.' },
};

import JsonLd from '@/components/JsonLd';
import { caseLd, crumbLd } from '@/lib/seo';
import { workBySlug } from '@/content/work';

export default function Page() {
  const w = workBySlug('moneyware-one');
  return (<><JsonLd data={[caseLd(w), crumbLd(w)]} /><FullDeck title="MoneyWare One · case study" src="/decks/moneyware-one/index.html" /></>);
}
