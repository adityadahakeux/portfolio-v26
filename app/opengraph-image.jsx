import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { homeCard, ogFonts, OG_SIZE } from '@/lib/og';

// The card WhatsApp, LinkedIn and Slack show when adityadahake.com is shared.
export const alt = 'Aditya Dahake — Senior Product Designer, fintech and enterprise. 4 years, Mumbai.';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OG() {
  const buf = await readFile(join(process.cwd(), 'public/logos/ebixcash-color.png'));
  const logo = `data:image/png;base64,${buf.toString('base64')}`;
  return new ImageResponse(homeCard(logo), { ...size, fonts: await ogFonts() });
}
