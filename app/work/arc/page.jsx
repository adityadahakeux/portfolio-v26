import DeckViewer from '@/components/DeckViewer';
import JsonLd from '@/components/JsonLd';
import { caseLd, crumbLd } from '@/lib/seo';
import { workBySlug } from '@/content/work';

// ARC opens as a presentation instead of the long case study page.
// The deck files live in /public/decks/arc/ (see the README there).
export const metadata = {
  alternates: { canonical: '/work/arc' },
  title: 'ARC — field force verification · case study presentation · Aditya Dahake',
  description: 'Case study presentation: ARC, a phone app and manager website that checks every field executive and every visit, used by a field force of 28,000+ at BMC Mumbai and KBZ Bank.',
  openGraph: { title: 'ARC — case study presentation by Aditya Dahake', description: 'How ARC checks every field executive and every visit, for a field force of 28,000+.', url: '/work/arc', type: 'article' },
  twitter: { card: 'summary_large_image', title: 'ARC — case study presentation by Aditya Dahake', description: 'How ARC checks every field executive and every visit, for a field force of 28,000+.' },
};

export default function Page() {
  const w = workBySlug('arc');
  return (<>
    {w && <JsonLd data={[caseLd(w), crumbLd(w)]} />}
    <DeckViewer
      title="ARC · case study"
      src="/decks/arc/index.html"
      pdf="/decks/arc/ARC-case-study.pdf"
      pdfName="Aditya-Dahake-ARC-case-study.pdf"
    />
  </>);
}
