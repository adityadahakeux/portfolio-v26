import { ImageResponse } from 'next/og';
import { caseCard, ogFonts, OG_SIZE } from '@/lib/og';

export const alt = 'MoneyWare One · EBIXCash — case study by Aditya Dahake';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(caseCard({ kicker: 'Fintech', name: 'MoneyWare One · EBIXCash', title: 'A wealth platform, redesigned from the inside.', plain: 'Software banks use to manage their clients’ investments: portfolios, mutual funds, goals and reports.', accent: '#6D4BD8' }), { ...size, fonts: await ogFonts() });
}
