'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRole } from '@/components/RoleContext';

// "I design the systems ____ depend on." The blank is a form field. It fills in
// with the people who rely on this work, and each word is one this site already
// uses. Idle: it runs through the list once, then rests on "people". Hover a
// chip and it previews that audience; pick one and it stays.
// The whole sentence is also in the markup as plain text for search engines and
// screen readers, so nothing here is hidden from them.

const COL = {
  people: '#F2EEE4', 'relationship managers': '#7FB5FF', 'HNI clients': '#E8C46A', banks: '#8FE3C2', investors: '#C9A6FF',
  borrowers: '#FF9EB5', 'field agents': '#FFB066', 'field teams': '#6FD6E8', merchants: '#B6E36B', 'job seekers': '#FF8A80',
};
const IDLE = ['people', 'relationship managers', 'HNI clients', 'banks', 'investors', 'borrowers', 'field agents', 'field teams', 'merchants', 'job seekers'];
const SLOT = { fintech: 'relationship managers', enterprise: 'field teams', operations: 'field agents', mobile: 'merchants', exploring: 'people' };

export const slotFor = (id) => SLOT[id] || 'people';

export default function HeroHeadline({ hoverId }) {
  const { role } = useRole();
  const [idle, setIdle] = useState('people');
  const [shown, setShown] = useState('people');
  const [phase, setPhase] = useState('rest'); // rest | out | in
  const [w, setW] = useState(null);
  const measure = useRef(null);
  const reduce = useRef(false);

  useEffect(() => { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);

  const target = role ? slotFor(role.id) : hoverId ? slotFor(hoverId) : idle;

  // idle: one pass through the list, then rest on "people" (nothing keeps moving)
  useEffect(() => {
    if (role || hoverId) return undefined;
    if (reduce.current) { setIdle('people'); return undefined; }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      if (i >= IDLE.length) { clearInterval(t); setIdle('people'); return; }
      setIdle(IDLE[i]);
    }, 2300);
    return () => clearInterval(t);
  }, [role, hoverId]);

  // the hero's right side tints its loose dots with the word's colour
  useEffect(() => { window.dispatchEvent(new CustomEvent('hl-word', { detail: COL[target] || COL.people })); }, [target]);

  // swap: old word rolls up and out, new word rolls up from below, the blank resizes
  useEffect(() => {
    if (target === shown) return undefined;
    if (reduce.current) { setShown(target); return undefined; }
    setPhase('out');
    const a = setTimeout(() => { setShown(target); setPhase('in'); }, 280);
    const b = setTimeout(() => setPhase('rest'), 330);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  // the blank is as wide as the word it holds
  useLayoutEffect(() => {
    const m = measure.current;
    if (m) setW(m.getBoundingClientRect().width + 6);
  }, [target]);
  useEffect(() => {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const m = measure.current; if (m) setW(m.getBoundingClientRect().width + 6); });
  }, []);

  return (
    <>
      <span className="sr-only">I design the systems {slotFor(role ? role.id : null)} depend on.</span>
      <span aria-hidden="true">
        I design the systems<br />
        <span className={`hl-slot ${role ? 'is-set' : ''}`} style={{ '--c': COL[target] || COL.people, width: w == null ? undefined : w }}>
          <span className={`hl-in ${phase === 'out' ? 'is-out' : phase === 'in' ? 'is-in' : ''}`}>{shown}</span>
        </span>
        <br />depend on.
        <span className="hl-m" ref={measure}>{target}</span>
      </span>
    </>
  );
}
