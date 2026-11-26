'use client';
import { useEffect, useState } from 'react';

// A steel kettle tilts and pours cutting chai into a glass while Aditya "types"
// a reply. It is the chat's loading signal: the glass is full when the answer
// lands (about 2.7 seconds). With "reduce motion" on, CSS shows the full glass.
const STEPS = ['boiling the water…', 'adding adrak…', 'pouring chai…'];

export function ChaiTyping() {
  const [k, setK] = useState(0);
  useEffect(() => { const t = setInterval(() => setK((x) => Math.min(x + 1, STEPS.length - 1)), 880); return () => clearInterval(t); }, []);
  const label = STEPS[k];
  const stroke = { fill: 'none', stroke: '#a39d90', strokeWidth: 1.4, strokeLinecap: 'round' };
  return (
    <span className="chai chai-kettle" role="status" aria-label="Aditya is typing">
      <svg viewBox="0 0 132 80" aria-hidden>
        <defs><clipPath id="chai-gl"><path d="M62 36 L98 36 L94 76 L66 76Z" /></clipPath></defs>
        <g className="kp-t"><path d="M80 30q-3-4 0-8" {...stroke} /><path d="M86 30q-3-4 0-8" {...stroke} /><path d="M92 30q-3-4 0-8" {...stroke} /></g>
        <g className="kp-k">
          <path d="M30 24Q16 24 18 38Q19 45 31 43" fill="none" stroke="#161512" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 24Q16 24 18 38Q19 45 31 43" fill="none" stroke="#cfcfd4" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M60 26L75 22 77 25 61 35Z" fill="#cfcfd4" stroke="#161512" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 22Q32 18 36 18H56Q60 18 60 22L62 44Q62 48 58 48H34Q30 48 30 44Z" fill="#cfcfd4" stroke="#161512" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M35 24L36.5 44" stroke="#fff" strokeWidth="2" opacity=".7" strokeLinecap="round" />
          <rect x="38" y="14" width="16" height="4" rx="1.5" fill="#9c9ca3" stroke="#161512" strokeWidth="1.4" />
          <circle cx="46" cy="11.5" r="2.4" fill="#161512" />
          <g className="kp-t"><path d="M72 18q-2-3 0-6" fill="none" stroke="#a39d90" strokeWidth="1.2" strokeLinecap="round" /></g>
        </g>
        <g clipPath="url(#chai-gl)">
          <rect className="kp-s" x="75.4" y="39" width="3.2" height="40" fill="#B8742F" />
          <g className="kp-f">
            <rect x="60" y="36" width="42" height="46" fill="#B8742F" />
            <rect x="60" y="36" width="42" height="3" fill="#E8C9A0" />
            <g className="kp-b" fill="#E8C9A0"><circle cx="74" cy="60" r="1.6" /><circle cx="84" cy="64" r="1.3" /><circle cx="90" cy="58" r="1.5" /></g>
          </g>
        </g>
        <ellipse className="kp-r" cx="77" cy="40" rx="10" ry="2" fill="none" stroke="#E8C9A0" strokeWidth="1" />
        <g className="kp-g"><path d="M62 36L98 36L94 76L66 76Z" fill="none" stroke="#F2EEE4" strokeWidth="2" strokeLinejoin="round" /></g>
        <g className="kp-t is-late"><path d="M74 33q-3-5 0-9" {...stroke} /><path d="M82 33q-3-5 0-9" {...stroke} /><path d="M90 33q-3-5 0-9" {...stroke} /></g>
      </svg>
      <span className="mono chai-label">{label}</span>
    </span>
  );
}
