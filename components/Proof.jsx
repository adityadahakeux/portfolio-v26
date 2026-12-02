'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compare, Reveal, MaskLines, BrowserFrame, PhoneFrame, ImageSlot, Laptop } from '@/components/ui';

// PROOF — the dark half of the homepage. First one screen rebuilt (drag it),
// then a pinned reel of real screens that slides sideways as you scroll down.

// "One screen, rebuilt" — a Loan Against Securities screen, before and after.
// Drop the two images in public/las/ and fill these paths; until then the
// section shows labelled placeholders.
const REBUILT = { before: '/gamma/dashboard-before.png', after: '/gamma/dashboard-after.png' };

// What changed on that screen, each tied to the usability principle behind it
// (Nielsen's heuristics). Facts only: every line describes the live screen.
const PRINCIPLES = [
  { h: 'Visibility of system status', t: 'Value, invested, profit and loss and cash sit together in the first card. How is the money doing is answered before any scroll.' },
  { h: 'Recognition rather than recall', t: 'The client’s risk profile, score and date are on the home screen, so nobody has to remember them or go looking.' },
  { h: 'Aesthetic and minimalist design', t: 'One clear order of importance replaces a grid of separate widgets that all shouted at the same volume.' },
  { h: 'Flexibility and efficiency of use', t: 'The next action sits beside the numbers it depends on, so the relationship manager acts from where they read.' },
];

// The reel, fintech first. `slot` items are placeholders for images to come:
// give them a `src` (and remove `slot`) when the picture arrives.
const REEL = [
  { kind: 'browser', src: '/gamma/dashboard-after.png', tag: 'MoneyWare One', note: 'The live client dashboard', href: '/work/moneyware-one' },
  { kind: 'phone', src: '/indhi/device-control.png', tag: 'INDHI', note: 'Light a room with one dial', href: '/work/indhi' },
  { kind: 'browser', src: '/moneyware/insights.png', tag: 'MoneyWare One', note: 'Portfolio insights, in plain view', href: '/work/moneyware-one' },
  { kind: 'browser', src: '/indhi/dashboard.png', tag: 'INDHI', note: 'Every device, group and unit of power', href: '/work/indhi' },
  { kind: 'phone', src: '/trumac/app/home.jpg', tag: 'TruMac', note: 'A storefront merchants already know', href: '/work/trumac' },
  { kind: 'browser', src: '/las/product.png', tag: 'LAS', note: 'Borrow against securities, in minutes', href: '/work/las' },
  { kind: 'browser', src: '/moneyware/explorer.png', tag: 'MoneyWare One', note: 'Find the right fund, then compare', href: '/work/moneyware-one' },
  { kind: 'phone', src: '/arc/field-home.png', tag: 'ARC', note: "The field agent's day", href: '/work/arc' },
  { kind: 'browser', src: '/arc/dashboard.jpg', tag: 'ARC', note: 'The whole field force on one screen', href: '/work/arc' },
  { kind: 'phone', src: '/indhi/mobile-home.png', tag: 'INDHI', note: 'Home, in the occupant\'s hand', href: '/work/indhi' },
  { kind: 'browser', src: '/securedebt/login.jpg', tag: 'Secure Debt', note: 'Recovery work, assigned and tracked', href: '/work/securedebt' },
];

function Reel() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-72%']);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="reel" ref={ref}>
      <div className="reel-sticky">
        <div className="wrap reel-head">
          <MaskLines className="h2" lines={['Real screens,', '*shipped to real users.*']} />
          <p className="mono reel-hint">Keep scrolling →</p>
        </div>
        <motion.div className="reel-track" style={{ x }}>
          {REEL.map((r, i) => (
            <Link href={r.href} key={i} className={`reel-item is-${r.kind}`}>
              {r.slot ? <ImageSlot label={r.slot} dark ratio={r.kind === 'phone' ? '9 / 19' : '16 / 10'} className={`reel-slot is-${r.kind}`} />
                : r.kind === 'browser'
                ? <Laptop src={r.src} alt={`${r.tag}: ${r.note}`} />
                : <PhoneFrame src={r.src} alt={`${r.tag}: ${r.note}`} />}
              <span className="reel-cap"><b className="mono">{r.tag}</b>{r.note}</span>
            </Link>
          ))}
        </motion.div>
        <div className="wrap"><div className="reel-bar"><motion.span style={{ scaleX: bar }} /></div></div>
      </div>
    </div>
  );
}

export default function Proof() {
  return (
    <section className="proof night" id="proof" data-section="Proof">
      <div className="wrap proof-rebuild">
        <div className="proof-copy">
          <Reveal as="p" className="mono eyebrow">MoneyWare One · the same screen</Reveal>
          <MaskLines className="h2" lines={['One screen,', '*rebuilt.*']} />
          <Reveal as="p" className="lede" delay={0.1}>
            The first screen an investor sees after logging in. The old one was a grid of separate widgets;
            the live one leads with the whole portfolio, the client’s risk profile and the next action.
            Drag the handle.
          </Reveal>
          <Reveal delay={0.15}><Link href="/work/moneyware-one" className="link-arrow">Open the MoneyWare One case study <span>→</span></Link></Reveal>
        </div>
        <Reveal delay={0.1} className="proof-compare">
          {REBUILT.before && REBUILT.after
            ? <Compare before={REBUILT.before} after={REBUILT.after} caption="MoneyWare One · client dashboard" ratio="1920 / 936" />
            : <div className="slot-pair"><ImageSlot label="LAS screen · before" dark /><ImageSlot label="LAS screen · after" dark /></div>}
        </Reveal>
        <div className="proof-why">
          <Reveal as="p" className="mono eyebrow">Why it changed · the principle behind each fix</Reveal>
          <ol className="proof-why-list">
            {PRINCIPLES.map((x, i) => (
              <Reveal as="li" key={x.h} className="proof-why-item" delay={i * 0.06} y={14}>
                <span className="mono proof-why-no">{String(i + 1).padStart(2, '0')}</span>
                <b>{x.h}</b>
                <p>{x.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
      <Reel />
    </section>
  );
}
