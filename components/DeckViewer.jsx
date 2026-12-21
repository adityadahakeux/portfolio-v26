'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Full-screen presentation viewer for a case study.
// The deck itself is a web-page export from Claude, kept in /public/decks/<slug>/.
// Top bar: a clear way back home, and a PDF download.
export default function DeckViewer({ title, src, pdf, pdfName }) {
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fetch(src, { method: 'HEAD' }).then((r) => setMissing(!r.ok)).catch(() => {});
    const onKey = (e) => { if (e.key === 'Escape') window.location.href = '/'; };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [src]);

  return (
    <div className="deckv" role="dialog" aria-label={title}>
      <div className="deckv-bar">
        <Link href="/" className="deckv-btn" aria-label="Back to home">
          <span aria-hidden="true">←</span> <span>Back to home</span>
        </Link>
        <p className="deckv-title">{title}</p>
        <a href={pdf} download={pdfName} className="deckv-btn deckv-primary">
          <span aria-hidden="true">↓</span> <span>Download PDF</span>
        </a>
      </div>
      {missing ? (
        <div className="deckv-missing">
          <p>The presentation is being updated. Please download the PDF instead.</p>
        </div>
      ) : (
        <iframe className="deckv-frame" src={src} title={title} allow="fullscreen" />
      )}
      <style>{`
        .deckv{position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;background:#0A0F2C;color:#E9ECF6}
        .deckv-bar{height:64px;flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 16px;border-bottom:1px solid #1f2752}
        .deckv-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 16px;border-radius:12px;border:1px solid #2B3470;background:#151B3F;color:#E9ECF6;font:600 15px/1 var(--f-sans);text-decoration:none;white-space:nowrap}
        .deckv-btn:hover{background:#1c2452}
        .deckv-btn:focus-visible{outline:2px solid #C6F36B;outline-offset:2px}
        .deckv-primary{background:#C6F36B;border-color:#C6F36B;color:#0A0F2C}
        .deckv-primary:hover{background:#d4f78a}
        .deckv-title{margin:0;font:500 15px/1.2 var(--f-sans);color:#A7AECB;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .deckv-frame{flex:1;width:100%;min-height:0;border:0;display:block;background:#0A0F2C}
        .deckv-missing{flex:1;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font:400 18px/1.5 var(--f-sans);color:#A7AECB}
        @media (max-width:640px){.deckv-title{display:none}}
      `}</style>
    </div>
  );
}
