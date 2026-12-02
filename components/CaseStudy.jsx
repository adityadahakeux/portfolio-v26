'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import SmoothScroll from '@/components/SmoothScroll';
import { WORK, workBySlug } from '@/content/work';
import { DEFAULT_ORDER, MORE_WORK } from '@/lib/roles';
import { ScrollPhone, JourneyBlock, ScrollBrowser, ShotsBlock } from '@/components/AppJourney';
import Hard from '@/components/fintech/Hard';
import { Decisions, InterviewStories, TrueToday } from '@/components/Decisions';
import { Glossed } from '@/components/Term';
import ProofVideo from '@/components/ProofVideo';
import { Laptop, ImageSlot, Em, Reveal, MaskLines, BrowserFrame, PhoneFrame, Compare, CountUp, EASE } from '@/components/ui';

// THE CASE STUDY TEMPLATE — one layout for every project.
// Hero → 60-second read → chapters (with a chapter rail) → outcome → next.
// Each project brings its own accent colour; everything else is shared.

/* ─────────── blocks ─────────── */

// Glance first: a long paragraph shows two lines; "More" opens the rest.
function TextBlock({ b }) {
  const [open, setOpen] = useState(false);
  const long = b.body && b.body.length > 150;
  return (
    <div className="cs-text">
      {b.kicker && <Reveal as="p" className="mono eyebrow">{b.kicker}</Reveal>}
      {b.title && <MaskLines className="h3" lines={[b.title]} />}
      {b.body && (
        <Reveal delay={0.08}>
          <p className={`cs-body ${long && !open ? 'is-clamped' : ''}`}><Glossed text={b.body} /></p>
          {long && <button type="button" className="btn-text mono cs-more" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Less' : 'More'}</button>}
        </Reveal>
      )}
    </div>
  );
}

function ImageBlock({ b }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  return (
    <motion.figure ref={ref} className={`cs-figure ${b.tall ? 'is-tall' : ''}`} style={{ scale }}>
      {b.frame === 'phone'
        ? <PhoneFrame src={b.src} alt={b.alt} />
        : <BrowserFrame src={b.src} alt={b.alt} url={b.url} tall={b.tall} />}
      {b.caption && <figcaption className="mono cap">{b.caption}</figcaption>}
    </motion.figure>
  );
}

function PhonesBlock({ b }) {
  return (
    <div className={`cs-phones n-${b.items.length}`}>
      {b.items.map((p, i) => (
        <Reveal key={p.src} className="cs-phone" delay={i * 0.1} y={40}>
          <PhoneFrame src={p.src} alt={p.caption} />
          <p className="mono cap">{p.caption}</p>
        </Reveal>
      ))}
    </div>
  );
}

function StepsBlock({ b }) {
  return (
    <div className="cs-steps">
      {b.kicker && <Reveal as="p" className="mono eyebrow">{b.kicker}</Reveal>}
      {b.title && <MaskLines className="h3" lines={[b.title]} />}
      <ol>
        {b.items.map((s, i) => (
          <Reveal as="li" key={s.k} delay={i * 0.06}>
            <span className="mono step-no">{String(i + 1).padStart(2, '0')}</span>
            <b>{s.k}</b>
            <span><Glossed text={s.v} /></span>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function SignalsBlock({ b }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let k = 0; const id = setInterval(() => { k += 1; setN(k); if (k > b.items.length) clearInterval(id); }, 420);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [b.items.length]);
  return (
    <div className="cs-signals" ref={ref}>
      {b.items.map((s, i) => (
        <span key={s} className={`signal mono ${n > i ? 'is-on' : ''}`}><i />{s}</span>
      ))}
      <span className={`signal-verdict mono ${n > b.items.length - 1 ? 'is-on' : ''}`}>Verified ✓</span>
    </div>
  );
}

function GapBlock() {
  return (
    <Reveal className="cs-gap">
      <svg viewBox="0 0 420 170" aria-label="Reported activity drifts away from ground truth during the day">
        <motion.path d="M8 120 C 80 112, 130 96, 190 84 S 330 58, 412 40" className="gap-reported"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
        <motion.path d="M8 120 C 80 124, 130 122, 190 128 S 330 148, 412 152" className="gap-truth"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2, ease: EASE }} />
        <text x="330" y="34" className="mono gap-l">REPORTED</text>
        <text x="300" y="166" className="mono gap-l">GROUND TRUTH</text>
      </svg>
      <p className="mono cap">Reported activity vs ground truth · the gap is the design problem</p>
    </Reveal>
  );
}

function CreditBlock() {
  const TOTAL = 48000, LIMIT = 150000;
  const [pct, setPct] = useState(60);
  const credit = Math.round((TOTAL * pct) / 100);
  const rupee = (n) => '₹' + n.toLocaleString('en-IN');
  return (
    <Reveal className="cs-credit">
      <div className="credit-row"><span className="mono">Order total</span><b>{rupee(TOTAL)}</b></div>
      <label className="credit-slider">
        <span className="mono">On TruMac credit · {pct}%</span>
        <input type="range" min="0" max="100" value={pct} onChange={(e) => setPct(+e.target.value)} aria-label="Share of the order charged to credit" />
      </label>
      <div className="credit-split">
        <div><span className="mono">Charged to credit</span><b>{rupee(credit)}</b></div>
        <div><span className="mono">Pay now</span><b>{rupee(TOTAL - credit)}</b></div>
      </div>
      <div className="credit-limit">
        <span className="mono">Credit limit remaining · {rupee(LIMIT - credit)}</span>
        <div className="credit-bar"><motion.i animate={{ width: `${((LIMIT - credit) / LIMIT) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} /></div>
      </div>
      <p className="mono cap">An illustration of the interaction, not real account data.</p>
    </Reveal>
  );
}

function QuoteBlock({ b }) {
  return (
    <div className="cs-quote">
      <Reveal as="p" className="mono eyebrow">Design judgment</Reveal>
      <MaskLines as="blockquote" className="h3 quote" lines={[`“${b.text}”`]} />
      {b.note && <Reveal as="p" className="cs-body" delay={0.1}>{b.note}</Reveal>}
    </div>
  );
}

function StatsBlock({ b }) {
  return (
    <div className="cs-stats">
      <div className="stats">
        {b.items.map((s) => (
          <Reveal key={s.l} className="stat"><b><CountUp value={s.v} /></b><span className="mono">{s.l}</span></Reveal>
        ))}
      </div>
      {b.note && <p className="mono cap">{b.note}</p>}
    </div>
  );
}

// On the public record — quoted word for word from the Press Information
// Bureau release, with a link so anyone can check it.
function RecordBlock() {
  return (
    <Reveal className="cs-record">
      <p className="mono cs-record-gov">Government of India · Ministry of Science &amp; Technology · TIFAC</p>
      <p className="mono">Press Information Bureau · 11 Feb 2021</p>
      <blockquote>“TIFAC unveils two new initiatives of Technology — SAKSHAM (Shramik Shakti Manch) — a dynamic job portal for mapping the skills of Shramiks vis-à-vis requirements of MSMEs…”</blockquote>
      <p className="cs-record-note">The same release names Sapio Analytics, Mumbai as the industry contributor to the project.</p>
      <a className="link-arrow" href="https://pib.gov.in/PressReleseDetailm.aspx?PRID=1697085" target="_blank" rel="noopener noreferrer">Read the PIB release <span>↗</span></a>
    </Reveal>
  );
}

function LogosBlock({ b }) {
  return (
    <Reveal className="cs-logos">
      {b.items.map((l) => <img key={l.alt} src={l.src} alt={l.alt} className="logo" />)}
    </Reveal>
  );
}

const BLOCKS = {
  text: TextBlock, image: ImageBlock, phones: PhonesBlock, steps: StepsBlock, signals: SignalsBlock,
  gap: GapBlock, credit: CreditBlock, quote: QuoteBlock, stats: StatsBlock, record: RecordBlock,
  video: ({ b }) => <Reveal className="cs-video"><ProofVideo id={b.id} name={b.name} label={b.label} /></Reveal>,
  logos: LogosBlock, journey: JourneyBlock, site: ScrollBrowser, shots: ShotsBlock, hard: ({ b }) => <Hard items={b.items} />, decisions: ({ b }) => <Decisions items={b.items} />, ask: ({ b }) => <InterviewStories items={b.items} />, truth: ({ b }) => <TrueToday items={b.items} note={b.note} />, compare: ({ b }) => <Reveal><Compare before={b.before} after={b.after} caption={b.caption} /></Reveal>,
};

/* ─────────── page ─────────── */

export default function CaseStudy({ slug }) {
  const w = workBySlug(slug);
  // Main projects count and loop among themselves; "More shipped work" pages
  // walk through each other, then hand back to the first main project.
  const idx = DEFAULT_ORDER.indexOf(slug);
  const isMore = idx === -1;
  const mi = MORE_WORK.indexOf(slug);
  const nextSlug = !isMore ? DEFAULT_ORDER[(idx + 1) % DEFAULT_ORDER.length]
    : MORE_WORK[mi + 1] || DEFAULT_ORDER[0];
  const next = workBySlug(nextSlug) || WORK[0];
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const heroRef = useRef(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const coverScale = useTransform(hp, [0, 1], [1, 0.94]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-chapter]'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(+e.target.dataset.chapter); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);

  const jump = (i) => {
    const el = document.querySelector(`[data-chapter="${i}"]`);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90 }); else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SmoothScroll>
      <motion.div className="cs-progress" style={{ scaleX: progress, '--a': w.accent }} aria-hidden />
      <main className="cs" style={{ '--a': w.accent }}>
        {/* hero */}
        <header className={`cs-hero ${w.cover && !w.cover.slot ? 'has-cover' : ''}`} ref={heroRef} data-section={w.name}>
          <div className="wrap">
            <div className="cs-crumbs mono">
              <Link href="/#work" className="link-back">← All work</Link>
              <span>{isMore ? 'More shipped work' : `Case study ${String(idx + 1).padStart(2, '0')} / ${String(DEFAULT_ORDER.length).padStart(2, '0')}`}</span>
            </div>
            <motion.p className="mono cs-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <i style={{ background: w.accent }} /> {w.name}
            </motion.p>
            <MaskLines as="h1" className="display cs-title" lines={[w.title]} />
            <Reveal as="p" className="lede cs-line" delay={0.2}>{w.line}</Reveal>
            <Reveal className="cs-meta" delay={0.3}>
              {[['Company', w.company], ['Year', w.year], ['Sector', w.sector], ['Platforms', w.platforms]].map(([k, v]) => (
                <div key={k}><span className="mono">{k}</span><b>{v}</b></div>
              ))}
            </Reveal>
          </div>
          {w.cover && (
            <div className={`wrap cs-cover is-${w.cover.frame}`}>
              <motion.div style={{ scale: coverScale, transformOrigin: 'center top' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 0.35, ease: EASE }}>
                {w.cover.slot ? <ImageSlot label={w.cover.slot} />
                  : w.cover.frame === 'photo' ? <figure className="cs-photo"><img src={w.cover.src} alt={w.cover.alt} /><figcaption className="mono cap">{w.cover.caption}</figcaption></figure>
                  : w.cover.frame === 'scroll-phone' ? <ScrollPhone src={w.cover.src} r={w.cover.r} alt={`${w.name} home screen`} />
                  : w.cover.frame === 'phone'
                  ? <PhoneFrame src={w.cover.src} alt={`${w.name} cover`} />
                  : <Laptop src={w.cover.src} alt={`${w.name} cover`} scrollOnHover />}
              </motion.div>
            </div>
          )}
          {!w.cover && (
            <div className="wrap cs-cover-type" aria-hidden>
              <span className="mono">Programme reach</span>
              <b>80,000+</b>
              <span className="mono">candidates matched across 250+ talukas</span>
            </div>
          )}
        </header>

        {/* 60-second read */}
        <section className="cs-quick" aria-label="60-second read" data-section="60-second read">
          <div className="wrap">
            <div className="cs-quick-head mono"><span>The 60-second read</span><span>Full story below ↓</span></div>
            <div className="cs-quick-grid">
              {[['The problem', w.quick.problem], ['My role', w.quick.role], ['Outcome', w.quick.outcome], ['The key idea', w.quick.idea]].map(([k, v], i) => (
                <Reveal key={k} className="cs-quick-cell" delay={i * 0.06}>
                  <span className="mono">{k}</span>
                  <p>{v}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* chapters */}
        <div className="wrap cs-body-grid">
          <nav className="cs-rail" aria-label="Chapters">
            <p className="mono">Chapters</p>
            <ol>
              {w.chapters.map((c, i) => (
                <li key={c.label}>
                  <button type="button" className={active === i ? 'is-on' : ''} onClick={() => jump(i)}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>{c.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="cs-chapters">
            {w.chapters.map((c, i) => (
              <section key={c.label} className="cs-chapter" data-chapter={i} data-section={c.label}>
                {c.blocks.map((b, j) => {
                  const B = BLOCKS[b.type];
                  return B ? <B key={j} b={b} /> : null;
                })}
              </section>
            ))}
          </div>
        </div>

        {/* outcome */}
        {w.outcome && (
          <section className="cs-outcome night" data-section="Outcome">
            <div className="wrap">
              <p className="mono eyebrow">Outcome</p>
              <MaskLines className="h2" lines={[w.outcome.title]} />
              <Reveal as="p" className="lede" delay={0.1}>{w.outcome.body}</Reveal>
              {w.truth && <div className="cs-truth"><TrueToday items={w.truth} /></div>}
            </div>
          </section>
        )}

        {/* next */}
        <Link href={`/work/${next.slug}`} className="cs-next night" style={{ '--a': next.accent }} data-section="Next project">
          <div className="wrap">
            <span className="mono">Next project</span>
            <span className="cs-next-name">{next.name} <span aria-hidden>→</span></span>
            <span className="cs-next-line"><Em>{next.title}</Em></span>
          </div>
        </Link>
      </main>
    </SmoothScroll>
  );
}
