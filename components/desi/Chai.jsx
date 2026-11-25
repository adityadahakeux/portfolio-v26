'use client';
import { useEffect, useState } from 'react';

// A cutting-chai glass that fills while Aditya "types" a reply.
// It is the chat's loading signal: the glass is full when the answer lands.
// With "reduce motion" on, it shows a still half-full glass (CSS handles it).
const STEPS = ['boiling the water…', 'adding adrak…', 'pouring chai…'];

export function ChaiTyping() {
  const [k, setK] = useState(0);
  useEffect(() => { const t = setInterval(() => setK((x) => Math.min(x + 1, STEPS.length - 1)), 480); return () => clearInterval(t); }, []);
  const label = STEPS[k];
  return (
    <span className="chai" role="status" aria-label="Aditya is typing">
      <svg viewBox="0 0 40 48" width="30" height="36" aria-hidden>
        <defs>
          <clipPath id="chai-glass"><path d="M7 10 L33 10 L29.5 44 L10.5 44 Z" /></clipPath>
        </defs>
        <g className="chai-steam" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M15 7 q-2 -2.5 0 -5" /><path d="M20 7 q2 -2.5 0 -5" /><path d="M25 7 q-2 -2.5 0 -5" />
        </g>
        <g clipPath="url(#chai-glass)">
          <rect className="chai-fill" x="0" y="10" width="40" height="34" />
          <rect className="chai-froth" x="0" y="10" width="40" height="2.2" />
        </g>
        <path d="M7 10 L33 10 L29.5 44 L10.5 44 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <g stroke="currentColor" strokeWidth="0.8" opacity=".45">
          <path d="M12 12 L13.4 42" /><path d="M17 12 L17.6 42" /><path d="M23 12 L22.4 42" /><path d="M28 12 L26.6 42" />
        </g>
      </svg>
      <span className="mono chai-label">{label}</span>
    </span>
  );
}
