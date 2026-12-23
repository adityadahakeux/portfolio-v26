import './globals.css';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/noto-sans-devanagari/devanagari-600.css';
import '@fontsource/noto-sans-devanagari/devanagari-700.css';
import { Analytics } from '@vercel/analytics/next';
import CommandBar from '@/components/CommandBar';
import { Nav, StatusBar } from '@/components/Chrome';

// Fonts are bundled with the site (no Google Fonts request): faster first
// paint, and nothing to block in strict networks.

export const metadata = {
  metadataBase: new URL('https://adityadahake.com'),
  title: { default: 'Aditya Dahake — Senior Product Designer (Fintech, Enterprise SaaS) in Mumbai', template: '%s' },
  alternates: { canonical: '/' },
  description: 'Senior Product Designer designing systems people depend on: wealth platforms at EBIXCash, field-force operations, embedded credit, smart infrastructure and government platforms.',
  keywords: ['Senior Product Designer', 'Product Designer', 'UX Designer', 'UI/UX Designer', 'Enterprise UX', 'Fintech', 'Wealth management', 'Loan against securities', 'Design systems', 'Field-force apps', 'Aditya Dahake', 'EBIXCash', 'Mumbai'],
  authors: [{ name: 'Aditya Dahake' }],
  // What WhatsApp, LinkedIn, Slack and Teams print under the share card.
  // Short on purpose: WhatsApp shows about two lines.
  openGraph: {
    type: 'website', locale: 'en_IN', url: '/',
    title: 'Aditya Dahake — Senior Product Designer, fintech & enterprise',
    description: '4 years across enterprise SaaS, fintech and field operations. Currently at EBIXCash, Mumbai.',
    siteName: 'Aditya Dahake',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aditya Dahake — Senior Product Designer, fintech & enterprise',
    description: '4 years across enterprise SaaS, fintech and field operations. Currently at EBIXCash, Mumbai.',
  },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#F2F0EA', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#work" className="skip">Skip to the work</a>
        <Nav />
        {children}
        <StatusBar />
        <CommandBar />
        <Analytics />
      </body>
    </html>
  );
}
