'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { EASE, useReducedMotion, Laptop } from '@/components/ui';
import { Glossed } from '@/components/Term';

// The phone screen is 9 : 19.2. A screenshot taller than that scrolls
// inside the frame; `r` is the screenshot's height ÷ width.
const SCREEN = 19.2 / 9;
const travel = (r) => Math.max(0, 1 - SCREEN / r) * 100; // % of the image height

// SCROLL PHONE — the hero of an app case study. As the visitor scrolls the
// page, the app's home screen scrolls inside the phone, like a thumb would.
export function ScrollPhone({ src, r, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.15'] });
  const y = useTransform(scrollYProgress, [0.12, 0.88], ['0%', `-${travel(r)}%`]);
  return (
    <div className="sp" ref={ref}>
      <div className="phone sp-phone">
        <i className="phone-btn b1" aria-hidden /><i className="phone-btn b2" aria-hidden /><i className="phone-btn b3" aria-hidden />
        <div className="phone-screen sp-screen">
          <motion.img src={src} alt={alt} style={{ y }} />
          <i className="phone-island" aria-hidden /><i className="laptop-glare" aria-hidden />
        </div>
      </div>
      <p className="mono sp-hint" aria-hidden>Scroll · the app scrolls with you</p>
    </div>
  );
}

// APP JOURNEY — one merchant order, screen by screen. Plays on its own once
// it's on screen; picking a step takes over. Long screens scroll themselves.
export function JourneyBlock({ b }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [k, setK] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || !inView || still) return;
    const t = setTimeout(() => setK((x) => (x + 1) % b.steps.length), 5200);
    return () => clearTimeout(t);
  }, [k, auto, inView, still, b.steps.length]);
  const s = b.steps[k];
  const shift = travel(s.r);

  return (
    <div className="aj" ref={ref}>
      <ol className="aj-steps">
        {b.steps.map((x, i) => (
          <li key={x.title}>
            <button type="button" className={`aj-step ${i === k ? 'is-on' : ''} ${i < k ? 'is-done' : ''}`} onClick={() => { setK(i); setAuto(false); }} aria-current={i === k}>
              <span className="aj-no mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="aj-copy">
                <b>{x.title}</b>
                <span className="aj-text"><Glossed text={x.text} /></span>
              </span>
              {i === k && auto && !still && <motion.i className="aj-timer" key={k} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.2, ease: 'linear' }} />}
            </button>
          </li>
        ))}
      </ol>
      <div className="aj-stage">
        <div className="phone aj-phone">
          <div className="phone-screen sp-screen">
            <AnimatePresence mode="wait">
              <motion.img
                key={s.src}
                src={s.src}
                alt={`TruMac · ${s.title}`}
                initial={{ opacity: 0, y: '0%' }}
                animate={{ opacity: 1, y: shift && !still ? ['0%', '0%', `-${shift}%`] : '0%' }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.3 }, y: { duration: 4.6, times: [0, 0.18, 1], ease: EASE } }}
              />
            </AnimatePresence>
          </div>
        </div>
        <p className="mono aj-cap">{String(k + 1).padStart(2, '0')} / {String(b.steps.length).padStart(2, '0')} · {s.title}</p>
      </div>
    </div>
  );
}

// SCROLL BROWSER — a long web page that scrolls inside a browser frame as
// the visitor scrolls past it. `r` is the screenshot's height ÷ width.
export function ScrollBrowser({ b }) {
  const ref = useRef(null);
  const view = 10 / 16; // the frame's height ÷ width
  const shift = Math.max(0, 1 - view / b.r) * 100;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.1'] });
  const y = useTransform(scrollYProgress, [0.1, 0.9], ['0%', `-${shift}%`]);
  return (
    <figure className="sb2" ref={ref}>
      <div className="browser">
        <div className="browser-bar" aria-hidden><span /><span /><span />{b.url && <b className="mono">{b.url}</b>}</div>
        <div className="sb2-view"><motion.img src={b.src} alt={b.alt} style={{ y }} /></div>
      </div>
      {b.caption && <figcaption className="mono cap">{b.caption}</figcaption>}
    </figure>
  );
}

// SHOTS — real screens behind tabs, one short caption each. For case
// studies where the screens carry the story and the words stay short.
export function ShotsBlock({ b }) {
  const [k, setK] = useState(0);
  const s = b.items[k];
  return (
    <div className="lx-ship">
      <div className="lx-ship-tabs" role="tablist" aria-label="Screens">
        {b.items.map((x, i) => (
          <button key={x.tab} type="button" role="tab" aria-selected={i === k} className={`lx-ship-tab ${i === k ? 'is-on' : ''}`} onClick={() => setK(i)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>{x.tab}
          </button>
        ))}
      </div>
      <div className="lx-ship-body">
        <AnimatePresence mode="wait">
          <motion.div key={s.src} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Laptop src={s.src} alt={`${b.product} · ${s.tab}`} scrollOnHover />
          </motion.div>
        </AnimatePresence>
        <p className="lx-ship-text"><span className="mono">{s.who}</span><Glossed text={s.text} /></p>
      </div>
    </div>
  );
}
