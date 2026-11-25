import Link from 'next/link';
import StationBoard from '@/components/desi/StationBoard';

// 404 — a missed local train. Every Mumbaikar has done it; there's always
// another one in a few minutes.
export const metadata = { title: 'Wrong platform · Aditya Dahake' };

export default function NotFound() {
  return (
    <main className="lost">
      <div className="wrap lost-in">
        <StationBoard mr="चुकीचे स्थानक" en="WRONG STATION" foot="Platform 404" size="lg" tilt={-6} className="is-lost" />
        <h1 className="h2">This page took the <em className="serif">wrong local train.</em></h1>
        <p className="lede">Happens to everyone in Mumbai. The next one leaves right away.</p>
        <div className="lost-actions">
          <Link href="/" className="btn btn-ink">Back to the homepage</Link>
          <Link href="/#work" className="btn-text mono">See the work →</Link>
        </div>
      </div>
    </main>
  );
}
