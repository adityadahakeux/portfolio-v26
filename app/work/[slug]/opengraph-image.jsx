import { ImageResponse } from 'next/og';
import { WORK, workBySlug } from '@/content/work';
import { caseCard, ogFonts, OG_SIZE } from '@/lib/og';

export const alt = 'Case study by Aditya Dahake';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return WORK.filter((w) => w.chapters.length && w.slug !== 'arc').map((w) => ({ slug: w.slug }));
}

export default async function OG({ params }) {
  const w = workBySlug(params.slug);
  return new ImageResponse(caseCard({
    kicker: w.sector.split(' · ')[0],
    name: `${w.name} · ${w.company}`,
    title: w.title.replace(/\*/g, ''),
    plain: w.line,
    accent: w.accent,
  }), { ...size, fonts: await ogFonts() });
}
