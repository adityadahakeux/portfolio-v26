import { notFound } from 'next/navigation';
import { WORK, workBySlug } from '@/content/work';
import CaseStudy from '@/components/CaseStudy';
import JsonLd from '@/components/JsonLd';
import { caseLd, crumbLd } from '@/lib/seo';

// One template for every case study. The words and pictures live in
// content/work.js; this page only decides which project to show.
export const dynamicParams = false;

export function generateStaticParams() {
  // ARC has its own page (app/work/arc), which opens the presentation.
  return WORK.filter((w) => w.chapters.length && w.slug !== 'arc').map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }) {
  const w = workBySlug(params.slug);
  if (!w) return {};
  const plain = w.title.replace(/\*/g, '');
  return {
    title: `${w.name} — ${plain} · Aditya Dahake`,
    alternates: { canonical: `/work/${w.slug}` },
    description: w.line,
    openGraph: { title: `${w.name} — case study by Aditya Dahake`, description: w.line, url: `/work/${w.slug}` },
    twitter: { card: 'summary_large_image', title: `${w.name} — case study by Aditya Dahake`, description: w.line },
  };
}

export default function Page({ params }) {
  if (!workBySlug(params.slug)) notFound();
  const w = workBySlug(params.slug);
  return (<>
    <JsonLd data={[caseLd(w), crumbLd(w)]} />
    <CaseStudy slug={params.slug} />
  </>);
}
