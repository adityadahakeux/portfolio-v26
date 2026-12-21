import { ImageResponse } from 'next/og';
import { workBySlug } from '@/content/work';
import { caseCard, ogFonts, OG_SIZE } from '@/lib/og';

export const alt = 'ARC — case study presentation by Aditya Dahake';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OG() {
  const w = workBySlug('arc');
  return new ImageResponse(caseCard({
    kicker: w.sector.split(' · ')[0],
    name: `${w.name} · ${w.company}`,
    title: 'Every field executive and every visit, checked.',
    plain: 'A phone app for the field force and a website for their managers, used at BMC Mumbai and KBZ Bank.',
    accent: w.accent,
  }), { ...size, fonts: await ogFonts() });
}
