'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, LayoutGroup } from 'framer-motion';
import { WORK } from '@/content/work';
import { ROLES, MORE_WORK } from '@/lib/roles';
import { useRole } from '@/components/RoleContext';
import { Reveal, EASE, ImageSlot } from '@/components/ui';

// THE INDEX — five projects as five big lines of type, in the visitor's order.
// Smaller shipped work (MORE_WORK in lib/roles.js) sits underneath as one quiet row.
// Change the role and the rows physically move to their new places.
// On desktop, a preview of the project follows the cursor over each row.

function Preview({ item, show }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });
  useEffect(() => {
    const m = (e) => { x.set(Math.max(40, window.innerWidth - 600)); y.set(Math.min(Math.max(e.clientY - 120, 90), window.innerHeight - 400)); };
    window.addEventListener('pointermove', m, { passive: true });
    return () => window.removeEventListener('pointermove', m);
  }, [x, y]);
  return (
    <motion.div className="preview" style={{ x: sx, y: sy }} aria-hidden>
      <AnimatePresence>
        {show && item && (
          <motion.div
            key={item.slug}
            className={`preview-card ${item.thumbTall ? 'is-tall' : ''}`}
            style={{ '--a': item.accent }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mon-bezel">
              <div className="mon-screen">
                {item.thumb
                  ? <img src={item.thumb} alt="" />
                  : item.slot ? <ImageSlot label={item.slot} ratio="4 / 3" />
                  : item.thumbLabel ? <div className="preview-type"><b>₹</b><span className="mono">{item.thumbLabel}</span></div> : <div className="preview-type"><b>80,000+</b><span className="mono">candidates matched · programme reach</span></div>}
                <i className="mon-glare" /><i className="mon-scan" />
              </div>
              <div className="mon-chin"><i className="mon-led" /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function WorkIndex() {
  const { role, order, setRole } = useRole();
  const [hover, setHover] = useState(null);
  const items = order.map((s) => WORK.find((w) => w.slug === s)).filter(Boolean);
  const top = role && role.id !== 'exploring' ? new Set(order.slice(0, 2)) : new Set();

  return (
    <section className="index" id="work" data-section="Work">
      <div className="wrap">
        <div className="index-head">
          <Reveal as="p" className="mono eyebrow">Selected work · {items.length} projects</Reveal>
          <Reveal className="index-order">
            <span className="mono">Ordered for</span>
            <div className="mini-chips" role="radiogroup" aria-label="Order the work for">
              {ROLES.filter((r) => r.id !== 'exploring').map((r) => (
                <button key={r.id} type="button" role="radio" aria-checked={role?.id === r.id}
                  className={`mini-chip ${role?.id === r.id ? 'is-on' : ''}`}
                  onClick={() => setRole(role?.id === r.id ? null : r.id)}>{r.chip}</button>
              ))}
            </div>
          </Reveal>
        </div>

        <LayoutGroup>
          <ol className="rows" onMouseLeave={() => setHover(null)}>
            {items.map((w, i) => (
              <motion.li key={w.slug} layout transition={{ layout: { duration: 0.8, ease: EASE } }} className="row-li">
                <Link
                  href={`/work/${w.slug}`}
                  className="row"
                  style={{ '--a': w.accent }}
                  onMouseEnter={() => setHover(w.slug)}
                  onFocus={() => setHover(w.slug)}
                >
                  <span className="row-no mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="row-name">
                    {w.name}
                    {top.has(w.slug) && <span className="row-badge mono">Best match</span>}
                    {w.current && !top.has(w.slug) && <span className="row-badge is-quiet mono">Current</span>}
                  </span>
                  <span className="row-line">{w.line}</span>
                  <span className="row-meta mono"><span>{w.sector}</span><span>{w.year}</span></span>
                  <span className="row-arrow" aria-hidden>→</span>
                  {w.thumb && <span className="row-thumb"><img src={w.thumb} alt="" loading="lazy" /></span>}
                </Link>
              </motion.li>
            ))}
          </ol>
        </LayoutGroup>

        {/* MORE SHIPPED WORK — smaller-scope projects, kept findable but out of the main list. */}
        <Reveal className="more-work">
          <p className="mono more-work-h">More shipped work</p>
          <ul className="more-work-list">
            {MORE_WORK.map((s) => WORK.find((w) => w.slug === s)).filter(Boolean).map((w) => (
              <li key={w.slug}>
                <Link href={`/work/${w.slug}`} className="more-work-item" style={{ '--a': w.accent }}>
                  <span className="more-work-name">{w.name}</span>
                  <span className="more-work-line">{w.line}</span>
                  <span className="more-work-meta mono">{w.sector} · {w.year}</span>
                  <span className="more-work-arrow" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Preview item={WORK.find((w) => w.slug === hover)} show={!!hover} />
    </section>
  );
}
