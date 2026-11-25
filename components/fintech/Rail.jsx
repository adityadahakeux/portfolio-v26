'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// THE RAIL — so nobody gets lost in a long case study. Every chapter is a
// dot on the right; the one on screen is lit, its name shows, and a click
// jumps there. "All work" is always one click away at the top.
export default function Rail() {
  const [items, setItems] = useState([]);
  const [on, setOn] = useState(null);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('section.fx-ch[id]'));
    setItems(els.map((el) => ({ id: el.id, label: el.dataset.label })));
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40 }); else el.scrollIntoView({ behavior: 'smooth' });
  };
  if (!items.length) return null;
  return (
    <nav className="rail" aria-label="Chapters">
      <Link href="/#work" className="rail-back mono">← All work</Link>
      <ol>
        {items.map((x, i) => (
          <li key={x.id}>
            <button type="button" className={`rail-dot ${on === x.id ? 'is-on' : ''}`} onClick={() => go(x.id)} aria-current={on === x.id}>
              <span className="rail-label mono">{String(i + 1).padStart(2, '0')} · {x.label}</span>
              <i aria-hidden />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
