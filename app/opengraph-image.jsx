import { ImageResponse } from 'next/og';
import { homeCard, ogFonts, OG_SIZE } from '@/lib/og';

// The card WhatsApp, LinkedIn and Slack show when adityadahake.com is shared.
export const alt = 'Aditya Dahake — Product Designer, fintech and enterprise. 3.5+ years, Mumbai.';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(homeCard(), { ...size, fonts: await ogFonts() });
}
