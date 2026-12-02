'use client';
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, EASE } from '@/components/ui';
import { Glossed } from '@/components/Term';

// KEY DECISIONS — visual first. On the left, the real screen with a numbered
// pin on the exact spot the decision lives. On the right, the decisions as
// one-line headlines; the open one shows why and what it cost.
// Each item: { d, why, cost, principle?, shot? }
//   shot = { src, kind: 'browser' | 'phone', x, y }   pin position in % of the image
//   shot = { note: ['big line', 'small line', …] }     a type card when no screen fits
export function Decisions({ items }) {
  const [k, setK] = useState(0);
  const stage = useRef(null);
  const cur = items[k];
  // On phones the screen sits above the list: bring it back into view so the
  // pin move is seen.
  const pick = (i) => {
    setK(i);
    const el = stage.current;
    if (!el || window.innerWidth > 900) return;
    if (el.getBoundingClientRect().top < 0) {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 }); else el.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const shot = cur.shot;
  return (
    <div className="pd">
      <div className="pd-stage" ref={stage}>
        <AnimatePresence mode="wait">
          <motion.div key={k} className="pd-frame-wrap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            {shot && shot.src ? (
              <div className={`pd-frame is-${shot.kind || 'browser'}`}>
                {shot.kind !== 'phone' && <div className="pd-bar" aria-hidden><span /><span /><span /></div>}
                <div className="pd-img">
                  <img src={shot.src} alt={`Screen for decision ${k + 1}: ${cur.d}`} loading="lazy" decoding="async" />
                  <span className="pd-pin" style={{ left: `${shot.x}%`, top: `${shot.y}%` }} aria-hidden>
                    <i />{k + 1}
                  </span>
                </div>
              </div>
            ) : (
              <div className="pd-note">
                <span className="pd-pin is-static" aria-hidden><i />{k + 1}</span>
                {(shot?.note || [cur.d]).map((l, i) => <p key={i} className={i === 0 ? 'pd-note-big' : 'mono'}>{l}</p>)}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <ol className="pd-list">
        {items.map((x, i) => {
          const on = i === k;
          return (
            <Reveal as="li" key={x.d} delay={i * 0.05} y={10} className={`pd-item ${on ? 'is-on' : ''}`}>
              <button type="button" className="pd-q" onClick={() => pick(i)} aria-expanded={on}>
                <span className="pd-no mono">{i + 1}</span>
                <span className="pd-d">{x.d}</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div className="pd-more" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                    <p><b className="mono">Why</b><Glossed text={x.why} /></p>
                    <p><b className="mono">Trade-off</b><Glossed text={x.cost} /></p>
                    {x.principle && <span className="pd-pr mono">Principle · {x.principle}</span>}
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}

// INTERVIEW STORIES — questions hiring panels ask, each answered by a specific
// part of this case study. Tap a question to see the short answer.
export function InterviewStories({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="iv">
      <ul className="iv-list">
        {items.map((x, i) => {
          const is = open === i;
          return (
            <li key={x.q} className={`iv-item ${is ? 'is-open' : ''}`}>
              <button type="button" className="iv-q" onClick={() => setOpen(is ? -1 : i)} aria-expanded={is}>
                <span className="mono iv-tag">Q</span>
                <span>“{x.q}”</span>
                <span className="iv-plus" aria-hidden>{is ? '–' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {is && (
                  <motion.div className="iv-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                    <p><Glossed text={x.a} /></p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// WHAT'S TRUE TODAY — outcomes in big type. Only facts already stated on this
// site: scale, where it is live, what shipped. No invented metrics.
export function TrueToday({ items, note }) {
  return (
    <div className="tt">
      <p className="mono tt-h">What’s true today</p>
      <ul className="tt-list">
        {items.map((x, i) => (
          <Reveal as="li" key={x.l} className="tt-item" delay={i * 0.06} y={12}>
            <b>{x.v}</b>
            <span>{x.l}</span>
          </Reveal>
        ))}
      </ul>
      {note && <p className="mono tt-note">{note}</p>}
    </div>
  );
}
