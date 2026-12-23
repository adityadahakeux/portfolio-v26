'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROLES, NODES } from '@/lib/roles';
import { WORK } from '@/content/work';
import { useRole, scrollToId } from '@/components/RoleContext';
import { EASE } from '@/components/ui';
import HeroHeadline from '@/components/desi/HeroHeadline';
import { ChaiTyping } from '@/components/desi/Chai';
import HeroCanvas from '@/components/desi/HeroCanvas';
import HeroBoard from '@/components/desi/HeroBoard';
import HeroDesk from '@/components/desi/HeroDesk';
import HeroSystem from '@/components/desi/HeroSystem';
import { PERSON } from '@/content/site';

// THE OPENING — the first screen is a conversation, not a banner.
// One question ("what are you hiring for?"), answered with one tap. The reply
// is pre-written; the map beside it lights up the domains that matter to that
// role, and everything below re-orders itself. Nothing here is generated.

const CENTER = { x: 50, y: 48 };

function SystemMap({ active, hover, setHover }) {
  const on = new Set(active);
  if (hover) on.add(hover);
  const any = on.size > 0;
  return (
    <div className={`map ${any ? 'is-set' : ''}`} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="map-svg">
        {NODES.map((n, i) => {
          const lit = on.has(n.id);
          const d = `M${CENTER.x} ${CENTER.y} L${n.x} ${n.y}`;
          return (
            <g key={n.id}>
              <path d={d} className="map-edge" vectorEffect="non-scaling-stroke" />
              <motion.path
                d={d}
                className="map-edge is-lit"
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: lit ? 1 : 0, opacity: lit ? 1 : 0 }}
                transition={{ duration: 0.9, delay: lit ? 0.15 + i * 0.05 : 0, ease: EASE }}
              />
              {(lit || (!any && i % 3 === 0)) && (
                <circle r="0.9" className={lit ? 'map-pulse is-lit' : 'map-pulse'}>
                  <animateMotion dur={`${2.4 + (i % 4) * 0.6}s`} repeatCount="indefinite" path={i % 2 ? d : `M${n.x} ${n.y} L${CENTER.x} ${CENTER.y}`} />
                </circle>
              )}
            </g>
          );
        })}
      </svg>
      <div className="map-center" style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}>
        <span className="map-center-in">AD</span>
      </div>
      {NODES.map((n, i) => {
        const lit = on.has(n.id);
        return (
          <motion.span
            key={n.id}
            className={`map-node mono ring-${n.ring} ${lit ? 'is-lit' : ''} ${any && !lit ? 'is-dim' : ''} ${hover === n.id ? 'is-hover' : ''}`}
            onMouseEnter={() => setHover(n.id)}
            onMouseLeave={() => setHover(null)}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.05, ease: EASE }}
          >
            <i />{n.label}
          </motion.span>
        );
      })}
    </div>
  );
}

function Face({ size = 36 }) {
  return PERSON.photo
    ? <span className="avatar is-photo" style={{ width: size, height: size }} aria-hidden><img src={PERSON.photo} alt="" /><i /></span>
    : <span className="avatar mono" style={{ width: size, height: size }} aria-hidden>AD<i /></span>;
}

// "Good evening" by the visitor's own clock. Set after mount so the server
// and browser never disagree.
function useGreeting() {
  const [g, setG] = useState('');
  useEffect(() => {
    const h = new Date().getHours();
    setG(h < 5 ? 'good night' : h < 12 ? 'good morning' : h < 17 ? 'good afternoon' : 'good evening');
  }, []);
  return g;
}

function Typing() {
  return <ChaiTyping />;
}

function Conversation({ onHover = () => {} }) {
  const { role, setRole } = useRole();
  const [phase, setPhase] = useState('idle'); // idle → typing → done
  useEffect(() => {
    if (!role) { setPhase('idle'); return; }
    setPhase('typing');
    const t = setTimeout(() => setPhase('done'), 2700); // long enough to see the kettle pour
    return () => clearTimeout(t);
  }, [role]);

  const lead = role ? WORK.find((w) => w.slug === role.order[0]) : null;
  const greet = useGreeting();

  return (
    <div className="chat" aria-live="polite">
      <div className="chat-head">
        <Face size={40} />
        <div><b>Aditya Dahake</b><span className="mono">Online · pick one, I&apos;ll reply</span></div>
        {!role && <span className="chat-nudge mono" aria-hidden>Tap one ↓</span>}
      </div>
      {!role && (
        <motion.div className="msg from-me msg-hello" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9, ease: EASE }}>
          <p>Namaste{greet ? `, ${greet}` : ''}. I&apos;m Aditya, a senior product designer working across enterprise, fintech and field operations. What are you hiring for? I&apos;ll put the most relevant work first.</p>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {!role ? (
          <motion.div
            key="chips"
            className="chips"
            role="radiogroup" aria-label="What are you hiring for?"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6, transition: { duration: 0.25, delay: 0 } }}
            transition={{ duration: 0.6, delay: 1.15, ease: EASE }}
          >
            {ROLES.map((r) => (
              <button key={r.id} type="button" role="radio" aria-checked="false" className="chip" onClick={() => { onHover(null); setRole(r.id); }}
                onMouseEnter={() => onHover(r.id)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(r.id)} onBlur={() => onHover(null)}>
                {r.chip}
              </button>
            ))}
            <button type="button" className="btn-text mono chat-skip" onClick={() => scrollToId('work')}>
              In a hurry? Skip the chai, show me the work ↓
            </button>
          </motion.div>
        ) : (
          <motion.div key={role.id} className="thread" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.div className="msg from-you" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <p>{role.ask}</p>
            </motion.div>
            <div className="msg from-me">
              {phase === 'typing' ? <Typing /> : (
                <div className="reply">
                  {role.briefing.map((line, i) => (
                    <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.35, ease: EASE }}>{line}</motion.p>
                  ))}
                  <motion.div className="reply-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: role.briefing.length * 0.35 + 0.1 }}>
                    <button type="button" className="btn btn-ink" onClick={() => scrollToId('work')}>
                      See {lead?.name} first <span aria-hidden>↓</span>
                    </button>
                    <button type="button" className="btn-text mono" onClick={() => setRole(null)}>Change answer</button>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Opening({ variant = 'desk' }) {
  const { role } = useRole();
  const [hover, setHover] = useState(null);
  const [chipHover, setChipHover] = useState(null);
  const hoverNode = NODES.find((n) => n.id === hover);
  // a chip that unmounts while the pointer is over it never says goodbye
  useEffect(() => { setChipHover(null); }, [role]);
  return (
    <section className={`opening ${variant === 'desk' || variant === 'desk-classic' ? 'is-night' : ''}`} data-section="Introduction" id="top">
      <div className="opening-grid wrap">
        <div className="opening-copy">
          <motion.div className="who" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Face size={44} />
            <div>
              <b>{PERSON.name}</b>
              <span className="mono">{PERSON.role} · designing in Mumbai</span>
            </div>
          </motion.div>
          {/* CSS rise (same look as before) so the headline paints before JavaScript loads: faster first view on phones */}
          <h1 className="display hl hl-rise">
            <HeroHeadline hoverId={chipHover} />
          </h1>
          <Conversation onHover={setChipHover} />
        </div>
        <motion.div className="opening-map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
          {variant === 'desk' ? <HeroSystem hoverId={role ? null : chipHover} /> : variant === 'desk-classic' ? <HeroDesk /> : variant === 'canvas' ? <HeroCanvas /> : variant === 'board' ? <HeroBoard /> : (<>
          <SystemMap active={role ? role.nodes : []} hover={hover} setHover={setHover} />
          <p className="mono map-cap" aria-live="polite">
            {hoverNode ? <><b>{hoverNode.label}</b> · {hoverNode.where}</>
              : role && role.nodes.length ? <>Lit for <b>{role.chip}</b> · hover any domain</>
              : 'Inner ring: products I design · outer ring: skills behind them'}
          </p></>)}
        </motion.div>
      </div>
    </section>
  );
}
