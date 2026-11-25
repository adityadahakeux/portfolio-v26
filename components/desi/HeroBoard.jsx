'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { WORK } from '@/content/work';
import { useRole } from '@/components/RoleContext';
import { useReducedMotion, EASE } from '@/components/ui';
import { DEFAULT_ORDER } from '@/lib/roles';

// HERO BOARD — the right side of the first screen.
// A real screen with my own review notes pinned on it, and three tiles that
// fill in when the visitor answers the chat. Every note below describes what
// is visible in the screenshot or repeats a line from the case study.

const BOARDS = {
  'moneyware-one': {
    kind: 'browser', src: '/gamma/dashboard-after.png', ratio: 2.05, where: 'moneyware one · client dashboard',
    pins: [
      { x: 22, y: 30, t: 'The whole portfolio first: value, invested, profit and loss, cash.' },
      { x: 76, y: 30, t: 'Risk profile, score and date, checked against the portfolio.' },
      { x: 14, y: 88, t: 'Goals with an end date and progress.' },
    ],
  },
  arc: {
    kind: 'browser', src: '/arc/dashboard.jpg', ratio: 1.8, where: 'arc · field-force dashboard',
    pins: [
      { x: 50, y: 25, t: 'Eight KPIs, each with its change against last week.' },
      { x: 27, y: 72, t: 'A live India map, down to state and district.' },
      { x: 82, y: 72, t: 'Product sold, ranked by state.' },
    ],
  },
  trumac: {
    kind: 'phones', srcs: ['/trumac/app/home.jpg', '/trumac/app/credit.jpg', '/trumac/app/emi.jpg'], ratio: 2.05, where: 'trumac · merchant app',
    pins: [
      { x: 18, y: 42, t: 'A familiar shop on top: search, categories, offers.' },
      { x: 50, y: 60, t: 'Credit, underneath, shown as one simple gauge.' },
      { x: 83, y: 58, t: 'Repayment as instalments, paid or due.' },
    ],
  },
};

function Stamp({ role }) {
  const best = role && role.id !== 'exploring';
  return (
    <motion.svg className="hb-stamp" viewBox="0 0 120 120" aria-hidden
      key={role ? role.id : 'none'}
      initial={{ scale: 1.9, opacity: 0, rotate: -34 }}
      animate={{ scale: 1, opacity: 0.9, rotate: -12 }}
      transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.5 }}>
      <defs><path id="hb-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontSize="9.6" letterSpacing="2.4" fill="currentColor" fontWeight="600"><textPath href="#hb-ring" startOffset="0">ADITYA DAHAKE · PRODUCT DESIGNER · MUMBAI ·</textPath></text>
      <text x="60" y={best ? 56 : 66} textAnchor="middle" fontSize={best ? 12 : 22} fontWeight="700" fill="currentColor">{best ? 'BEST' : 'AD'}</text>
      {best && <text x="60" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">MATCH</text>}
    </motion.svg>
  );
}

function Stage({ board, active, setActive, stop, role, slug }) {
  return (
    <div className="hb-wrap">
    <div className="hb-stage" style={{ aspectRatio: board.ratio }}>
      {board.kind === 'browser'
        ? <img className="hb-shot" src={board.src} alt="" />
        : <div className="hb-phones">{board.srcs.map((s) => <span key={s}><img src={s} alt="" /></span>)}</div>}
      {board.pins.map((p, i) => (
        <button key={i} type="button" className={`hb-pin ${active === i ? 'is-on' : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}
          onMouseEnter={() => { stop(); setActive(i); }} onFocus={() => { stop(); setActive(i); }} onClick={() => { stop(); setActive(i); }}
          aria-label={`Note ${i + 1}: ${p.t}`}>{i + 1}</button>
      ))}
    </div>
      {role && <Stamp role={role} />}
    </div>
  );
}

export default function HeroBoard() {
  const { role } = useRole();
  const still = useReducedMotion();
  const order = role ? role.order : DEFAULT_ORDER;
  const slug = BOARDS[order[0]] ? order[0] : 'moneyware-one';
  const board = BOARDS[slug];
  const lead = WORK.find((w) => w.slug === slug);
  const also = useMemo(() => order.map((s) => WORK.find((w) => w.slug === s)).find((w) => w && w.slug !== slug && w.thumb), [order, slug]);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => { setActive(0); setAuto(true); }, [slug]);
  useEffect(() => {
    if (!auto || still) return;
    const t = setInterval(() => setActive((a) => (a + 1) % board.pins.length), 3800);
    return () => clearInterval(t);
  }, [auto, still, board.pins.length]);

  const filled = !!role;
  return (
    <div className={`hb ${filled ? 'is-filled' : ''}`}>
      <div className="hb-head mono">
        <span><i /> {board.where}</span>
        <Link href={`/work/${slug}`}>Open case study →</Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
          <Stage board={board} active={active} setActive={setActive} stop={() => setAuto(false)} role={role} slug={slug} />
        </motion.div>
      </AnimatePresence>

      <div className="hb-note" aria-live="polite">
        <b className="mono">{active + 1}/{board.pins.length}</b>
        <AnimatePresence mode="wait">
          <motion.p key={slug + active} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>{board.pins[active].t}</motion.p>
        </AnimatePresence>
      </div>

      <div className="hb-tiles">
        <div className={`hb-tile ${filled ? '' : 'is-ghost'}`}>
          <span className="mono">What shipped</span>
          {filled ? <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5, ease: EASE }}>{lead.quick.outcome}</motion.p> : <><i /><i /></>}
        </div>
        <div className={`hb-tile ${filled ? '' : 'is-ghost'}`}>
          <span className="mono">My role</span>
          {filled ? <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5, ease: EASE }}>{lead.quick.role}</motion.p> : <><i /><i /></>}
        </div>
        {filled && also ? (
          <Link href={`/work/${also.slug}`} className="hb-tile hb-also">
            <span className="mono">Also relevant</span>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5, ease: EASE }}>
              <img src={also.thumb} alt="" />
              <b>{also.name} →</b>
            </motion.div>
          </Link>
        ) : (
          <div className="hb-tile is-ghost"><span className="mono">Also relevant</span><i /><i /></div>
        )}
      </div>
      {!filled && <p className="hb-hint mono">← Pick a role and these three fill in</p>}
    </div>
  );
}
