'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Laptop, EASE } from '@/components/ui';
import { useRole } from '@/components/RoleContext';

// HERO B — "my desk". The right side of the first screen is a design canvas,
// the place a product designer actually works: frames, a sticky note, a
// component, and a live cursor with my name on it. Everything can be dragged.
// Frames light up for the role the visitor picks in the chat.

const FRAMES = [
  { id: 'wealth', roles: ['fintech', 'enterprise'], x: 2, y: 4, w: 64, tag: 'Frame · MoneyWare One', size: '1920 × 936' },
  { id: 'las', roles: ['fintech'], x: 40, y: 56, w: 56, tag: 'Frame · Loan Against Securities', size: '1600 × 903' },
];

export default function HeroCanvas() {
  const { role } = useRole();
  const ref = useRef(null);
  const [sel, setSel] = useState(null);
  const lit = (f) => !role || f.roles.includes(role.id) || role.id === 'exploring';
  return (
    <div className="hc" ref={ref} aria-label="A design canvas with a few of my projects. Drag the frames around.">
      <div className="hc-bar mono" aria-hidden><i /><i /><i /><span>aditya-dahake.fig</span><b>Page 1</b></div>
      <div className="hc-board">
        {FRAMES.map((f, i) => (
          <motion.div key={f.id} className={`hc-frame ${sel === f.id ? 'is-sel' : ''} ${lit(f) ? '' : 'is-dim'}`}
            style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, zIndex: sel === f.id ? 5 : 2 + i }}
            drag dragConstraints={ref} dragElastic={0.08} dragMomentum={false}
            onPointerDown={() => setSel(f.id)} onHoverStart={() => setSel(f.id)}
            initial={{ opacity: 0, y: 30, rotate: i ? 2 : -2 }} animate={{ opacity: 1, y: 0, rotate: i ? 1.5 : -1.5 }}
            transition={{ duration: 0.9, delay: 0.6 + i * 0.2, ease: EASE }}>
            <span className="hc-label mono">{f.tag}</span>
            <Laptop src={f.id === 'wealth' ? '/gamma/dashboard-after.png' : '/las/product.png'} alt="" />
            <span className="hc-size mono">{f.size}</span>
            <i className="hc-h h1" /><i className="hc-h h2" /><i className="hc-h h3" /><i className="hc-h h4" />
          </motion.div>
        ))}

        <motion.div className="hc-note" drag dragConstraints={ref} dragMomentum={false}
          initial={{ opacity: 0, scale: .8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -4 }} transition={{ duration: .7, delay: 1.1, ease: EASE }}>
          <b>What I own</b>
          <p>Requirements → flows → UI → design system → checking what ships.</p>
        </motion.div>

        <motion.div className="hc-chip" drag dragConstraints={ref} dragMomentum={false}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: 1.3, ease: EASE }}>
          <span className="mono">Component</span><em>Button / Primary</em><i />
        </motion.div>

        <motion.div className="hc-cursor" aria-hidden
          initial={{ left: '8%', top: '86%' }}
          animate={{ left: ['8%', '30%', '58%', '44%', '8%'], top: ['86%', '40%', '50%', '82%', '86%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 2 }}>
          <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l14 7-6 2-3 7z" fill="#FF4F1A" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
          <span>Aditya</span>
        </motion.div>
      </div>
      <p className="mono map-cap">Drag anything · this is how I work, in public</p>
    </div>
  );
}
