'use client';
import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import ProofVideo from '@/components/ProofVideo';
import { COMPANIES, METHOD, TOOLS, ARCHIVE, ENGAGEMENTS, PERSON } from '@/content/site';
import { Reveal, MaskLines, EASE, BrowserFrame, PhoneFrame, useMumbaiTime } from '@/components/ui';
import HornOK from '@/components/desi/Horn';

/* ─────────────── Credentials: a slow ribbon of logos ─────────────── */
export function Credentials() {
  const row = [...COMPANIES, ...COMPANIES];
  return (
    <section className="creds" aria-label="Companies and institutions" data-section="Introduction">
      <div className="wrap creds-head">
        <p className="mono">Built at, freelanced for, and trusted across</p>
        <p className="mono creds-facts">Fintech · Field ops · Gov-tech · IoT · Insurance · Legal · Ed-tech</p>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((c, i) => <span key={i} className="logo-slot" aria-hidden={i >= COMPANIES.length}><img src={c.m} alt={i < COMPANIES.length ? c.alt : ''} className="logo-m" style={{ height: c.h }} /></span>)}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Method: six stages, a line that fills as you read ─────────────── */
export function Method() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="method" id="method" data-section="Method">
      <div className="wrap method-grid">
        <div className="method-side">
          <Reveal as="p" className="mono eyebrow">Method · as the only designer</Reveal>
          <MaskLines className="h2" lines={['No research team. No design team.', '*A method that holds up anyway.*']} />
          <Reveal as="p" className="lede method-lede" delay={0.05}>Most of the products on this site were designed without a design team around me. This is how I keep the work honest without a design review built in.</Reveal>
          <Reveal className="tools" delay={0.1}>
            <p className="mono">Tools I work in, day to day</p>
            <ul className="tool-row">{TOOLS.map((t, i) => (
              <li key={t.name} className="tool-chip" style={{ '--i': i }}>
                <span className="tool-mark"><img src={t.logo} alt="" /></span>
                <span className="tool-name">{t.name}</span>
              </li>
            ))}</ul>
          </Reveal>
        </div>
        <ol className="stages" ref={ref}>
          <span className="stages-line" aria-hidden><motion.i style={{ scaleY: fill }} /></span>
          {METHOD.map((s, i) => (
            <Reveal as="li" key={s.no} className="stage" delay={i * 0.04}>
              <span className="stage-no mono">{s.no}</span>
              <h3 className="stage-name">{s.name}</h3>
              <p className="stage-d">{s.d}</p>
              <div className="tags">{s.tags.map((t) => <span key={t} className="tag mono">{t}</span>)}</div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* An archive site screenshot that scrolls as the page scrolls past it, so
   the whole design is seen on phones too (no hover needed). */
function ArchShot({ a }) {
  const ref = useRef(null);
  const [r, setR] = useState(3.5);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'end 0.05'] });
  const y = useTransform(scrollYProgress, [0.08, 0.92], ['0%', `-${Math.max(0, 1 - 0.36 / r) * 100}%`]);
  return (
    <div className="arch-shot browser" ref={ref}>
      <div className="browser-bar" aria-hidden><span /><span /><span />{a.url && <b className="mono">{a.url}</b>}</div>
      <div className="arch-shot-view">
        <motion.img src={a.shot} alt={`${a.name} website, full page`} loading="lazy" style={{ y }} onLoad={(e) => setR(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth)} />
      </div>
      <span className="arch-shot-hint mono" aria-hidden>Scroll · the whole site</span>
    </div>
  );
}

/* ─────────────── Archive: six more systems, filterable ─────────────── */
export function Archive() {
  const tags = [...new Set(ARCHIVE.map((a) => a.tag))];
  const [filter, setFilter] = useState(null);
  const [open, setOpen] = useState(0);
  const [peek, setPeek] = useState(-1);
  return (
    <section className="archive" id="archive" data-section="Archive">
      <div className="wrap">
        <div className="archive-head">
          <div>
            <Reveal as="p" className="mono eyebrow">Archive · {ARCHIVE.length} more systems</Reveal>
            <MaskLines className="h2" lines={['The same method,', '*wherever the work demanded it.*']} />
          </div>
          <Reveal className="mini-chips" delay={0.1}>
            <button type="button" className={`mini-chip ${filter === null ? 'is-on' : ''}`} onClick={() => setFilter(null)}>All</button>
            {tags.map((t) => (
              <button key={t} type="button" className={`mini-chip ${filter === t ? 'is-on' : ''}`} onClick={() => setFilter(filter === t ? null : t)}>{t}</button>
            ))}
          </Reveal>
        </div>
        <ul className="arch">
          {ARCHIVE.map((a, i) => {
            const dim = filter && a.tag !== filter;
            const isOpen = open === i && !dim;
            return (
              <li key={a.name} className={`arch-row ${dim ? 'is-dim' : ''} ${isOpen ? 'is-open' : ''}`} onMouseEnter={() => !dim && setPeek(i)} onMouseLeave={() => setPeek(-1)}>
                <button type="button" className="arch-btn" onClick={() => setOpen(isOpen ? -1 : i)} onMouseEnter={() => !dim && setOpen(i)} aria-expanded={isOpen}>
                  <span className="mono arch-year">{a.year}</span>
                  <span className="arch-name">{a.name}</span>
                  <span className="mono arch-domain">{a.domain}</span>
                  <span className="arch-plus" aria-hidden>{isOpen ? '–' : '+'}</span>
                </button>
                <AnimatePresence>
                  {peek === i && (
                    <motion.div className="arch-peek" initial={{ opacity: 0, x: 40, y: '-50%' }} animate={{ opacity: 1, x: 0, y: '-50%' }} exit={{ opacity: 0, x: 24, y: '-50%' }} transition={{ duration: 0.35, ease: EASE }} aria-hidden>
                      {a.shot && <div className="arch-peek-shot"><img src={a.shot} alt="" /></div>}
                      <div className="arch-peek-logo">{a.logo ? <img src={a.logo} alt="" /> : <b>{a.name}</b>}</div>
                      <p>{a.meta.join(' · ')}</p>
                      <span className="mono">{a.domain} · {a.year}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="arch-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                      {a.shot && <ArchShot a={a} />}
                      <p>{a.insight}</p>
                      {a.video && <div className="arch-video"><ProofVideo id={a.video} name={a.name} label={`Watch ${a.name} in action`} /></div>}
                      <div className="tags">{a.meta.map((m) => <span key={m} className="tag mono">{m}</span>)}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────── Engagements: client work, owned end to end ─────────────── */
function SocSketch() {
  const nodes = [[16, 30], [30, 14], [34, 46], [56, 34], [78, 18], [80, 52], [58, 66], [40, 76]];
  const edges = [[0, 2], [1, 2], [2, 3], [3, 4], [2, 6], [3, 5], [6, 5], [7, 3]];
  return (
    <div className="soc">
      <svg viewBox="0 0 100 90" aria-hidden>
        {edges.map(([a, b], i) => (
          <motion.line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08 }} />
        ))}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 5 ? 3.6 : 2.4} className={i === 5 ? 'hot' : ''} />)}
      </svg>
      <span className="mono soc-tag"><i className="live-dot" /> In build</span>
    </div>
  );
}

export function Engagements() {
  return (
    <section className="engage" id="engagements" data-section="Engagements">
      <div className="wrap">
        <Reveal as="p" className="mono eyebrow">Engagements · direct client work</Reveal>
        <MaskLines className="h2" lines={['Client work, owned end to end.', '*Research through to shipped build.*']} />
        <div className="eng-list">
          {ENGAGEMENTS.map((v, i) => (
            <Reveal key={v.name} className="eng" delay={i * 0.06}>
              <div className="eng-copy" style={{ '--a': v.accent }}>
                <div className="eng-top mono"><span>0{i + 1}</span><span className={`eng-status ${v.status === 'In build' ? 'is-live' : ''}`}>{v.status}</span></div>
                <h3 className="eng-name">{v.name}</h3>
                <p className="mono eng-kind">{v.kind}</p>
                <p className="eng-line">{v.line}</p>
              </div>
              <div className={`eng-visual is-${v.device}`}>
                {v.device === 'phone' && v.shots.map((s, k) => <PhoneFrame key={s} src={s} alt={`${v.name} screen ${k + 1}`} />)}
                {v.device === 'browser' && v.shots.map((s, k) => <BrowserFrame key={s} src={s} alt={`${v.name} screen ${k + 1}`} />)}
                {v.device === 'none' && <SocSketch />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Closing: the invitation ─────────────── */
export function Closing() {
  const time = useMumbaiTime();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(PERSON.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  return (
    <section className="closing night" id="contact" data-section="Contact">
      <div className="closing-marquee" aria-hidden>
        <div className="closing-track">
          {[0, 1].map((k) => <span key={k}>Let&apos;s build something <em className="serif">people depend on</em> — </span>)}
        </div>
      </div>
      <div className="wrap closing-grid">
        <div>
          <p className="mono eyebrow">Contact</p>
          <a className="closing-email" href={PERSON.mailto}>{PERSON.email}</a>
          <div className="closing-horn"><HornOK /></div>
          <div className="closing-actions">
            <button type="button" className="btn btn-paper" onClick={copy}>{copied ? 'Copied ✓ Chai’s on me' : 'Copy email'}</button>
            <a className="btn btn-line" href={PERSON.resume} download={PERSON.resumeName}>Download résumé</a>
            <a className="btn btn-line" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <dl className="closing-facts mono">
          <div><dt>Based in</dt><dd>Mumbai, India</dd></div>
          <div><dt>Local time</dt><dd>{time || '--:--'} IST</dd></div>
          <div><dt>Open to</dt><dd>Product design roles</dd></div>
          <div><dt>Replies</dt><dd>Email is fastest</dd></div>
        </dl>
      </div>
      <footer className="wrap foot mono">
        <span>© {new Date().getFullYear()} {PERSON.name}</span>
        <span>Designed and built in Mumbai, one chai at a time</span>
        <button type="button" onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))}>Back to top ↑</button>
      </footer>
    </section>
  );
}

