'use client';
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOOLS } from '@/content/site';
import { useRole } from '@/components/RoleContext';
import { useReducedMotion, EASE } from '@/components/ui';

// THE TOOLKIT — a closed toolbox with "AD" on the lid. Tap it (or drag the lid
// up) and the tools spring out. Each tool can be picked up and thrown (it
// snaps back), tapped to see what I use it for, and marked "I use it too",
// so a visitor sees how much of their stack we already share.

const SPRING = { type: 'spring', stiffness: 380, damping: 22 };

export default function ToolBox() {
  const { role } = useRole();
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(null);
  const [mine, setMine] = useState([]);
  const dragged = useRef(false);
  const cur = TOOLS.find((t) => t.name === pick);
  const toggleMine = (n) => setMine((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]));

  const line = !open
    ? (role ? `Hiring for ${role.chip.toLowerCase()}? Open the box: this is what I’d bring.` : 'Open the box. Then tap the tools you use too.')
    : mine.length
      ? `You and I share ${mine.length} of ${TOOLS.length} tools. ${mine.length >= 3 ? 'We’d be up to speed on day one.' : 'Tap more if you use them.'}`
      : 'Tap a tool to see what I use it for. Drag one around; it comes back.';

  return (
    <div className={`tbx ${open ? 'is-open' : ''}`}>
      <p className="mono tbx-h">My toolkit, day to day</p>
      <p className="tbx-line" aria-live="polite">{line}</p>

      <div className="tbx-stage">
        <ul className="tbx-tools" aria-hidden={!open}>
          <AnimatePresence>
            {open && TOOLS.map((t, i) => {
              const on = pick === t.name;
              const shared = mine.includes(t.name);
              return (
                <motion.li
                  key={t.name}
                  className={`tbx-tool ${on ? 'is-on' : ''} ${shared ? 'is-mine' : ''}`}
                  initial={still ? { opacity: 0 } : { opacity: 0, y: 150, scale: 0.3, rotate: (i % 2 ? 1 : -1) * 25 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={still ? { opacity: 0 } : { opacity: 0, y: 140, scale: 0.3, transition: { duration: 0.3, delay: (TOOLS.length - i) * 0.03 } }}
                  transition={still ? { duration: 0.2 } : { ...SPRING, delay: 0.12 + i * 0.06 }}
                  drag={!still}
                  dragSnapToOrigin
                  dragElastic={0.6}
                  whileDrag={{ scale: 1.12, rotate: -6, zIndex: 5 }}
                  whileHover={still ? undefined : { y: -4 }}
                >
                  <button type="button" onClick={() => setPick(on ? null : t.name)} aria-pressed={on}>
                    <span className="tool-mark"><img src={t.logo} alt="" draggable="false" /></span>
                    <span className="tool-name">{t.name}</span>
                    {shared && <span className="tbx-tick" aria-label="you use it too">✓</span>}
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        <AnimatePresence>
          {open && cur && (
            <motion.div key={cur.name} className="tbx-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25, ease: EASE }}>
              <span className="tool-mark"><img src={cur.logo} alt="" /></span>
              <div>
                <b>{cur.name}</b>
                <p>{cur.use}</p>
              </div>
              <button type="button" className={`tbx-me mono ${mine.includes(cur.name) ? 'is-on' : ''}`} onClick={() => toggleMine(cur.name)}>
                {mine.includes(cur.name) ? '✓ You use it too' : '+ I use it too'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* the box itself */}
        <button type="button" className="tbx-box" onClick={() => { if (dragged.current) { dragged.current = false; return; } setOpen((o) => !o); setPick(null); }} aria-expanded={open} aria-label={open ? 'Pack the tools back into the box' : 'Open the toolkit'}>
          <motion.span
            className="tbx-lid"
            animate={{ rotateX: open ? -125 : 0 }}
            transition={still ? { duration: 0 } : { type: 'spring', stiffness: 160, damping: 14 }}
            drag={!open && !still ? 'y' : false}
            dragConstraints={{ top: -40, bottom: 0 }}
            dragElastic={0.2}
            dragSnapToOrigin
            onDragStart={() => { dragged.current = true; }}
            onDragEnd={(e, info) => { if (info.offset.y < -18) setOpen(true); setTimeout(() => { dragged.current = false; }, 50); }}
          >
            <span className="tbx-handle" aria-hidden />
            <span className="tbx-badge mono" aria-hidden>AD</span>
          </motion.span>
          <span className="tbx-body" aria-hidden>
            <span className="tbx-latch" />
            <span className="tbx-label mono">{open ? 'Pack up' : 'Tap · or lift the lid'}</span>
          </span>
          {!open && !still && <span className="tbx-wiggle" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
