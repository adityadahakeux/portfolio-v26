'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE } from '@/components/ui';

// ASK HERO — the opening of a fintech case study is a conversation.
// The visitor picks a question; Aditya's short answer appears on the left and
// the stage on the right reacts (zooms into a screen, runs a simulation…).
// Questions with `goto` also offer a jump to the section that answers in full.

export default function AskHero({ kicker, name, logo, title, plain, intro, questions, Stage, accent, meta }) {
  const [active, setActive] = useState(null);
  const [typing, setTyping] = useState(false);
  const [shown, setShown] = useState(null);
  const t = useRef(null);

  const ask = (q) => {
    if (typing || shown?.id === q.id) return;
    setActive(q.id);
    setTyping(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => { setTyping(false); setShown(q); }, 650);
  };
  useEffect(() => () => clearTimeout(t.current), []);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -60 }); else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fx-hero" style={{ '--a': accent }}>
      <div className="fx-hero-copy">
        <div className="fx-crumbs mono">
          <Link href="/#work" className="link-back">← All work</Link>
          <span>{kicker}</span>
        </div>
        {logo && <motion.img className="fx-logo" src={logo} alt={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} />}
        <motion.p className="fx-name mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><i />{name}</motion.p>
        <motion.h1 className="fx-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>{title}</motion.h1>

        {plain && (
          <motion.p className="fx-plain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            <span className="mono">In plain words</span>{plain}
          </motion.p>
        )}

        <div className="fx-chat" aria-live="polite">
          <motion.div className="fx-msg is-me" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <span className="fx-ava mono">AD</span>
            <p>{intro}</p>
          </motion.div>
          <AnimatePresence mode="wait">
            {active && (
              <motion.div key={active} className="fx-thread" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="fx-msg is-you"><p>{questions.find((q) => q.id === active).q}</p></div>
                <div className="fx-msg is-me">
                  <span className="fx-ava mono">AD</span>
                  {typing ? <span className="fx-typing"><i /><i /><i /></span> : shown && (
                    <div className="fx-answer">
                      {shown.a.map((p, i) => <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.25 }}>{p}</motion.p>)}
                      {shown.goto && <button type="button" className="fx-go mono" onClick={() => jump(shown.goto)}>Show me the full story ↓</button>}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="fx-chips" role="group" aria-label="Ask a question">
            {questions.map((q) => (
              <button key={q.id} type="button" className={`fx-chip ${active === q.id ? 'is-on' : ''}`} onClick={() => ask(q)}>{q.q}</button>
            ))}
          </div>
        </div>

        {meta && (
          <dl className="fx-meta">
            {meta.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
      </div>

      <motion.div className="fx-stage" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2, ease: EASE }}>
        <Stage active={shown?.id || null} onAsk={(id) => { const q = questions.find((x) => x.id === id); if (q) ask(q); }} />
      </motion.div>
    </header>
  );
}

// A numbered section with a big mono index, shared by both case studies.
export function Chapter({ id, no, kicker, title, children, night = false }) {
  return (
    <section id={id} data-label={kicker} className={`fx-ch ${night ? 'night' : ''}`}>
      <div className="wrap">
        <div className="fx-ch-head">
          <span className="fx-ch-no mono">{no}</span>
          <div>
            <p className="mono eyebrow">{kicker}</p>
            <h2 className="h2">{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
