'use client';

import { useEffect } from 'react';

// A case study presentation that covers the whole page.
// The deck is a self-contained page in /public/decks/<slug>/ with its own
// navigation bar (Home, previous/next, PDF), keyboard, swipe and scroll control.
export default function FullDeck({ title, src }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#F7F5FF' }}>
      <iframe src={src} title={title} allow="fullscreen" autoFocus
        style={{ width: '100%', height: '100%', border: 0, display: 'block' }} />
    </div>
  );
}
