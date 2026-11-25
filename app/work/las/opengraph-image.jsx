import { ImageResponse } from 'next/og';
import { caseCard, ogFonts, OG_SIZE } from '@/lib/og';

export const alt = 'Loan Against Securities · EBIXCash — case study by Aditya Dahake';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(caseCard({ kicker: 'Fintech', name: 'Loan Against Securities · EBIXCash', title: 'Borrow against your portfolio, without selling it.', plain: 'A 17-screen borrowing journey where shares and mutual funds are the security.', accent: '#0E8A6A' }), { ...size, fonts: await ogFonts() });
}
