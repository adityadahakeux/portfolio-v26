'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY } from '@/content/glossary';

// TERM — a word an international reader may not know (DEMAT, GST, lakh…).
// Dotted underline; hover, focus or tap shows a one-line meaning. The tip is
// drawn at page level so clamped paragraphs never cut it off.
export function Term({ children, tip }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const w = Math.min(280, window.innerWidth - 24);
    const left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 12));
    const above = r.top > 120;
    setPos({ left, w, top: above ? r.top - 8 : r.bottom + 8, above });
  };
  const hide = () => setPos(null);
  useEffect(() => {
    if (!pos) return undefined;
    window.addEventListener('scroll', hide, { passive: true });
    return () => window.removeEventListener('scroll', hide);
  }, [pos]);
  return (
    <>
      <span
        ref={ref}
        className={`term ${pos ? 'is-on' : ''}`}
        tabIndex={0}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={(e) => { e.stopPropagation(); pos ? hide() : show(); }}
        aria-label={`${typeof children === 'string' ? children : ''}: ${tip}`}
      >
        {children}
      </span>
      {pos && typeof document !== 'undefined' && createPortal(
        <span role="tooltip" className={`term-tip ${pos.above ? 'is-above' : ''}`} style={{ left: pos.left, top: pos.top, width: pos.w }}>
          {tip}
        </span>,
        document.body,
      )}
    </>
  );
}

// Escape a term for use in a RegExp.
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const KEYS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const RX = new RegExp(`(?<![\\w-])(${KEYS.map(esc).join('|')})(?![\\w-])`, 'g');

// GLOSSED — plain text in, the same text out with the first use of each
// glossary term wrapped in a Term.
export function Glossed({ text }) {
  if (typeof text !== 'string' || !text) return text || null;
  const seen = new Set();
  const out = [];
  let last = 0;
  text.replace(RX, (m, _g, i) => {
    const key = KEYS.find((k) => k === m);
    if (!key || seen.has(key)) return m;
    seen.add(key);
    if (i > last) out.push(text.slice(last, i));
    out.push(<Term key={i} tip={GLOSSARY[key]}>{m}</Term>);
    last = i + m.length;
    return m;
  });
  if (!out.length) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
