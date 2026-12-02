'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, EASE } from '@/components/ui';

// KEY DECISIONS — the part a senior interviewer reads. Each card is one
// decision: what I chose, why, what it cost, and (when it applies) the
// usability principle behind it. Glanceable: the decision is the headline,
// the reasoning sits one tap away on small screens and open on large ones.
export function Decisions({ items }) {
  return (
    <ol className="dec">
      {items.map((x, i) => (
        <Reveal as="li" key={x.d} className="dec-card" delay={i * 0.06} y={16}>
          <span className="dec-no mono">Decision {String(i + 1).padStart(2, '0')}</span>
          <h3 className="dec-d">{x.d}</h3>
          <dl className="dec-dl">
            <div><dt className="mono">Why</dt><dd>{x.why}</dd></div>
            <div><dt className="mono">Trade-off</dt><dd>{x.cost}</dd></div>
          </dl>
          {x.principle && <span className="dec-pr mono">Principle · {x.principle}</span>}
        </Reveal>
      ))}
    </ol>
  );
}

// INTERVIEW STORIES — questions a hiring panel actually asks, each answered
// by a specific part of this case study. Tap a question to see the short answer.
export function InterviewStories({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="iv">
      <p className="iv-intro">Questions hiring panels ask, and the part of this project that answers each one. Ask me for the long version.</p>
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
                    <p>{x.a}</p>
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
