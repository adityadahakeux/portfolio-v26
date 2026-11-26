import LasCase from '@/components/fintech/LasCase';

export const metadata = {
  alternates: { canonical: '/work/las' },
  title: 'Loan Against Securities — borrow without selling · Aditya Dahake',
  description: 'Case study: revamping the Digital LAS borrowing journey across 17 screens at EBIXCash.',
  openGraph: { title: 'Loan Against Securities — borrow without selling', description: 'Case study by Aditya Dahake: revamping the 17-screen Digital LAS borrowing journey at EBIXCash.', url: '/work/las', type: 'article' },
  twitter: { card: 'summary_large_image', title: 'Loan Against Securities — borrow without selling', description: 'Case study by Aditya Dahake: revamping the 17-screen Digital LAS borrowing journey at EBIXCash.' },
};

import JsonLd from '@/components/JsonLd';
import { caseLd, crumbLd } from '@/lib/seo';
import { workBySlug } from '@/content/work';

export default function Page() {
  const w = workBySlug('las');
  return (<><JsonLd data={[caseLd(w), crumbLd(w)]} /><LasCase /></>);
}
