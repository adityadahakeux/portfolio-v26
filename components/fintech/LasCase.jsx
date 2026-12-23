'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SmoothScroll from '@/components/SmoothScroll';
import AskHero, { Chapter } from '@/components/fintech/AskHero';
import Hard from '@/components/fintech/Hard';
import Rail from '@/components/fintech/Rail';
import { Decisions, InterviewStories, TrueToday } from '@/components/Decisions';
import { Glossed } from '@/components/Term';
import { Reveal, CountUp, EASE, BrowserFrame, Laptop } from '@/components/ui';

// LOAN AGAINST SECURITIES (Digital LAS) — case study.
// A UI revamp of the whole borrowing journey from a 28-page requirements
// document. The interactive pieces on this page are rebuilt from the revamp
// prototype; holdings and amounts are illustrative, not real client data.
//
// To add real before/after screens later, drop them in public/las/ and add an
// image chapter below.
const ACCENT = '#0E8A6A';
// Money, two ways. India groups digits 3-then-2 (₹4,00,000) and says lakh;
// most of the world groups by 3 (₹400,000) and says thousand / million.
// The visitor picks; the rupee amounts never change, only how they're written.
const inr = (n, f = 'in') => '₹' + Math.round(n).toLocaleString(f === 'in' ? 'en-IN' : 'en-US');
const inWords = (n, f = 'in') => {
  if (!n) return '';
  if (f === 'in') return n >= 1e7 ? `${+(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `${+(n / 1e5).toFixed(2)} lakh` : '';
  return n >= 1e6 ? `${+(n / 1e6).toFixed(2)} million` : n >= 1e3 ? `${+(n / 1e3).toFixed(0)} thousand` : '';
};

/* ─────────── hero stage: pledge simulator ─────────── */
const HOLDINGS = [
  { id: 'a', name: 'Large-cap shares', kind: 'DEMAT', value: 400000, ltv: 0.5 },
  { id: 'b', name: 'Banking shares', kind: 'DEMAT', value: 250000, ltv: 0.5 },
  { id: 'c', name: 'Debt mutual fund', kind: 'Mutual fund', value: 300000, ltv: 0.8 },
  { id: 'd', name: 'Hybrid mutual fund', kind: 'Mutual fund', value: 150000, ltv: 0.8 },
];

function PledgeStage({ active }) {
  const [on, setOn] = useState(new Set());
  const [f, setF] = useState('in');
  useEffect(() => {
    if (active === 'pledge' && on.size === 0) {
      const t1 = setTimeout(() => setOn(new Set(['a'])), 500);
      const t2 = setTimeout(() => setOn(new Set(['a', 'c'])), 1300);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = (id) => setOn((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const pledged = HOLDINGS.filter((h) => on.has(h.id));
  const limit = pledged.reduce((a, h) => a + h.value * h.ltv, 0);
  const worth = pledged.reduce((a, h) => a + h.value, 0);
  const max = HOLDINGS.reduce((a, h) => a + h.value * h.ltv, 0);
  const pct = max ? limit / max : 0;
  const R = 62; const C = Math.PI * R;

  return (
    <div className="lx-stage">
      <div className="lx-stage-head">
        <span className="mono">Your portfolio</span>
        <span className="lx-fmt" role="group" aria-label="How numbers are written">
          <button type="button" className={`mono ${f === 'in' ? 'is-on' : ''}`} aria-pressed={f === 'in'} onClick={() => setF('in')}>₹ 4,00,000 · lakh</button>
          <button type="button" className={`mono ${f === 'intl' ? 'is-on' : ''}`} aria-pressed={f === 'intl'} onClick={() => setF('intl')}>₹ 400,000 · thousand</button>
        </span>
        <span className="mono lx-tag">Illustrative values</span>
      </div>
      <div className="lx-grid">
        <ul className="lx-holdings">
          {HOLDINGS.map((h) => {
            const is = on.has(h.id);
            return (
              <li key={h.id}>
                <button type="button" className={`lx-h ${is ? 'is-on' : ''}`} onClick={() => toggle(h.id)} aria-pressed={is}>
                  <span className="lx-h-main"><b>{h.name}</b><span className="mono">{h.kind} · up to {h.ltv * 100}%</span></span>
                  <span className="lx-h-val">{inr(h.value, f)}<small className="mono">{inWords(h.value, f)}</small></span>
                  <span className="lx-h-btn mono">{is ? 'Pledged ✓' : '+ Pledge'}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="lx-meter">
          <svg viewBox="0 0 160 92" aria-hidden>
            <path d={`M18 80 A ${R} ${R} 0 0 1 142 80`} className="lx-track" />
            <motion.path d={`M18 80 A ${R} ${R} 0 0 1 142 80`} className="lx-fill" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - pct) }} transition={{ duration: 0.8, ease: EASE }} />
          </svg>
          <motion.b key={limit + f} initial={{ opacity: 0.3, y: 4 }} animate={{ opacity: 1, y: 0 }}>{inr(limit, f)}</motion.b>
          <span className="mono">loan limit{limit ? ` · ${inWords(limit, f)}` : ''}</span>
          <p className="lx-lakh mono">{f === 'in' || !limit ? '1 lakh = 100,000 · 1 crore = 10 million' : `In India: ${inr(limit, 'in')} · ${inWords(limit, 'in')}`}</p>
          <p>{pledged.length ? <>Against {inr(worth, f)} pledged. <strong>Nothing sold.</strong></> : 'Tap a holding to pledge it.'}</p>
        </div>
      </div>
    </div>
  );
}

const QUESTIONS = [
  { id: 'what', q: 'What is a loan against securities?', a: ['You borrow against the shares and mutual funds you already hold, without selling them. They are pledged as collateral and stay invested while the loan runs.'] },
  { id: 'pledge', q: 'Can I try it?', a: ['Yes. Tap a holding to pledge it and watch the limit change. Picking holdings into a list like this is how the revamped eligibility step works.'] },
  { id: 'brief', q: 'What was the brief?', a: ['A 28-page requirements document covering 17 screens of an existing React app. Front end only: the APIs stayed as they were.'], goto: 'l-brief' },
  { id: 'journey', q: 'How does the journey work?', a: ['Eleven steps for a DEMAT loan, nine for a mutual-fund loan, all from one timeline component. The product decides the steps; the design never hard-codes them.'], goto: 'l-journey' },
  { id: 'hard', q: 'What was hardest?', a: ['The trust moments. OTPs, KYC fetched from outside partners, a pledge marked with the depository, an e-mandate, a video KYC. Each needed a clear status, not a spinner.'], goto: 'l-parts' },
];

/* ─────────── the brief: 17 screens ─────────── */
const SCREENS = [
  ['S1', 'Login & OTP'], ['S2', 'Background only', 'none'], ['S3', 'Product selection'], ['S4', 'Application timeline'],
  ['S5', 'Portfolio eligibility'], ['S6', 'Loan details', 'verify'], ['S7', 'KYC document fetch'], ['S8', 'Document upload'],
  ['S9', 'Credit score'], ['S10', 'Applicant details'], ['S11', 'Securities pledge'], ['S12', 'Bank details'],
  ['S13', 'E-mandate'], ['S14', 'Video KYC'], ['S15', 'Summary & e-sign'], ['S16', 'Background only', 'none'], ['S17', 'Dashboard'],
];

/* ─────────── reusable parts ─────────── */
function OtpDemo() {
  const [d, setD] = useState(['', '', '', '', '', '']);
  const refs = useRef([]);
  const full = d.every((x) => x);
  const set = (i, v) => {
    const c = v.replace(/\D/g, '').slice(-1);
    const n = [...d]; n[i] = c; setD(n);
    if (c && i < 5) refs.current[i + 1]?.focus();
  };
  const key = (i, e) => { if (e.key === 'Backspace' && !d[i] && i > 0) refs.current[i - 1]?.focus(); };
  return (
    <div className="lx-part">
      <p className="mono eyebrow">Part 1 · Inline OTP</p>
      <h3>Verify where you typed it.</h3>
      <p className="lx-part-p">Verified where you typed it. No extra screen.</p>
      <div className="lx-otp-field">
        <label className="mono">Mobile number</label>
        <div className="lx-otp-row"><span>+91 98•• ••• 210</span>{full ? <motion.i className="lx-ok" initial={{ scale: 0 }} animate={{ scale: 1 }}>✓ Verified</motion.i> : <span className="mono lx-sent">OTP sent</span>}</div>
        <div className="lx-otp">
          {d.map((x, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" aria-label={`Digit ${i + 1}`} value={x} onChange={(e) => set(i, e.target.value)} onKeyDown={(e) => key(i, e)} className={full ? 'is-ok' : ''} />
          ))}
        </div>
        <p className="cap mono">{full ? 'Try clearing a box to reset.' : 'Type any six digits to try it.'}</p>
      </div>
    </div>
  );
}

const STATES = [
  { k: 'idle', t: 'Not fetched yet', b: 'Fetch' },
  { k: 'load', t: 'Fetching from the KYC partner…', b: null },
  { k: 'done', t: 'Fetched · PAN and address verified', b: 'Re-fetch' },
];
function StatusDemo() {
  const [s, setS] = useState(0);
  useEffect(() => { if (s === 1) { const t = setTimeout(() => setS(2), 1600); return () => clearTimeout(t); } }, [s]);
  const st = STATES[s];
  return (
    <div className="lx-part">
      <p className="mono eyebrow">Part 2 · Status box</p>
      <h3>Every outside check shows where it is.</h3>
      <p className="lx-part-p">One status pattern for every partner wait. Never a mystery spinner.</p>
      <div className={`lx-status is-${st.k}`}>
        <span className="lx-status-ic">{st.k === 'done' ? '✓' : st.k === 'load' ? <i className="lx-spin" /> : '•'}</span>
        <div><b>KYC documents</b><p>{st.t}</p></div>
        {st.b && <button type="button" className="mono" onClick={() => setS(1)}>{st.b}</button>}
      </div>
      <p className="cap mono">Reused later for the securities pledge and video KYC steps.</p>
    </div>
  );
}

/* ─────────── configurable journey ─────────── */
const CONFIGS = {
  demat: { name: 'Loan against DEMAT securities', steps: ['Portfolio eligibility', 'Loan details', 'KYC document fetch', 'Document upload', 'Credit score', 'Applicant details', 'Securities pledge', 'Bank details', 'E-mandate', 'Video KYC', 'Summary & e-sign'] },
  mf: { name: 'Loan against mutual funds', steps: ['Portfolio eligibility', 'Loan details', 'KYC document fetch', 'Document upload', 'Applicant details', 'Securities pledge', 'Bank details', 'E-mandate', 'Summary & e-sign'] },
};
function Journey() {
  const [p, setP] = useState('demat');
  const [cur, setCur] = useState(0);
  const [shake, setShake] = useState(null);
  const steps = CONFIGS[p].steps;
  useEffect(() => setCur(0), [p]);
  const click = (i) => { if (i <= cur) setCur(i); else { setShake(i); setTimeout(() => setShake(null), 500); } };
  return (
    <div className="lx-journey">
      <div className="lx-jtop">
        <div className="seg">
          {Object.entries(CONFIGS).map(([k, c]) => <button key={k} type="button" className={p === k ? 'is-on' : ''} onClick={() => setP(k)}>{c.name}</button>)}
        </div>
        <span className="mono lx-jcount"><CountUp value={String(steps.length)} key={p} /> steps</span>
      </div>
      <motion.ol layout className="lx-steps">
        <AnimatePresence initial={false}>
          {steps.map((s, i) => {
            const st = i < cur ? 'done' : i === cur ? 'cur' : 'lock';
            return (
              <motion.li layout key={s} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1, x: shake === i ? [0, -5, 5, -3, 0] : 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
                <button type="button" className={`lx-step is-${st}`} onClick={() => click(i)}>
                  <i>{st === 'done' ? '✓' : st === 'lock' ? '🔒' : i + 1}</i>
                  <span>{s}</span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ol>
      <div className="lx-jfoot">
        <p>{shake !== null ? 'Finish the current step first. Incomplete steps block the next one.' : <>Step {cur + 1} of {steps.length}: <b>{steps[cur]}</b></>}</p>
        <div>
          <button type="button" className="btn-text mono" onClick={() => setCur(0)}>Reset</button>
          <button type="button" className="btn btn-ink" onClick={() => setCur((c) => Math.min(steps.length - 1, c + 1))} disabled={cur === steps.length - 1}>Complete step →</button>
        </div>
      </div>
      <p className="cap mono">Green done · orange now · locked ahead. Switch the product to rebuild it.</p>
    </div>
  );
}

/* ─────────── consent ─────────── */
function Consent() {
  const box = useRef(null);
  const [end, setEnd] = useState(false);
  const [ok, setOk] = useState(false);
  const on = () => { const el = box.current; if (el.scrollTop + el.clientHeight >= el.scrollHeight - 6) setEnd(true); };
  const T = ['Eligibility', 'Sanction', 'Pledge and lien', 'Charges', 'Consent to contact', 'Data', 'Liability', 'Acceptance'];
  return (
    <div className="lx-consent">
      <div className="lx-doc" ref={box} onScroll={on} data-lenis-prevent>
        <p className="mono">Terms and conditions · sample</p>
        {T.map((t, i) => <div key={t}><b>{i + 1}. {t}</b><span /><span /><span className="short" /></div>)}
        <p className="mono lx-doc-end">— End of document —</p>
      </div>
      <div className="lx-consent-foot">
        {!end && <p className="mono lx-warn">↓ Scroll to the end of the terms to enable consent.</p>}
        <label className={end ? '' : 'is-off'}><input type="checkbox" disabled={!end} checked={ok} onChange={(e) => setOk(e.target.checked)} /> I have read and agree to the terms</label>
        <button type="button" className="btn btn-ink" disabled={!ok}>{ok ? 'Continue ✓' : 'Continue'}</button>
      </div>
    </div>
  );
}

const PARTNERS = [
  ['Digio', 'KYC, e-sign, video KYC, e-mandate'],
  ['NSDL · CDSL', 'Pledge on DEMAT securities'],
  ['MF Central', 'Pledge on mutual funds'],
  ['Credit bureau', 'Credit score check'],
];


/* ─────────── what shipped: the revamped screens ─────────── */
const SHOTS = [
  { id: 'login', s: 'S1', tab: 'Login', src: '/las/login.png', url: 'las · login', text: 'One screen. Inline OTP. Continue unlocks when checks pass.' },
  { id: 'product', s: 'S3', tab: 'Pick a loan', src: '/las/product.png', url: 'las · product selection', text: 'Every loan type in one list, explained before any form.' },
  { id: 'kyc', s: 'S7', tab: 'KYC fetch', src: '/las/kyc.png', url: 'las · kyc document fetch', text: 'One card per applicant: done, waiting, or retry.' },
  { id: 'upload', s: 'S8', tab: 'Documents', src: '/las/upload.png', url: 'las · document upload', text: 'Upload once, tag for many purposes.' },
];

function Shipped() {
  const [k, setK] = useState(0);
  const shot = SHOTS[k];
  return (
    <div className="lx-ship">
      <div className="lx-ship-tabs" role="tablist" aria-label="Revamped screens">
        {SHOTS.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === k} className={`lx-ship-tab ${i === k ? 'is-on' : ''}`} onClick={() => setK(i)}>
            <span className="mono">{x.s}</span>{x.tab}
          </button>
        ))}
      </div>
      <div className="lx-ship-body">
        <AnimatePresence mode="wait">
          <motion.div key={shot.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Laptop src={shot.src} alt={`Loan Against Securities, ${shot.tab} screen`} scrollOnHover />
          </motion.div>
        </AnimatePresence>
        <p className="lx-ship-text"><span className="mono">{shot.s} · {shot.tab}</span>{shot.text}</p>
      </div>
    </div>
  );
}

/* ─────────── key decisions + interview stories ─────────── */
const DECISIONS = [
  { d: 'Triage the brief before designing anything.', why: 'A 28-page brief covered 17 screens of a product already in production.', cost: 'Three screens were left as they were (two background-only, one checked for order only). Less visual uniformity, less risk to a live product.', shot: { note: ['17 screens mapped', '14 with real UI work', '3 left alone: 2 background-only, 1 order check'] } },
  { d: 'Merge four login screens into one, with inline OTP.', why: 'Each extra screen before the loan even starts is a place to drop off.', cost: 'One screen now carries more states: typing, OTP sent, verified, error. Continue unlocks only when the checks pass.', principle: 'Visibility of system status', shot: { src: '/las/login.png', kind: 'browser', x: 72, y: 56 } },
  { d: 'One status pattern for every outside partner.', why: 'KYC, pledge, e-mandate and video KYC all depend on partners that can be slow, pending or failing.', cost: 'Partner-specific detail is flattened into three states: not started, in progress, done. Reused across the journey.', principle: 'Visibility of system status', shot: { src: '/las/kyc.png', kind: 'browser', x: 59, y: 46 } },
  { d: 'Make consent unlock only after scrolling to the end of the terms.', why: 'This is a loan secured on the borrower’s own investments. Agreeing without reading is the mistake to prevent.', cost: 'Deliberate friction, added to one step on purpose.', principle: 'Error prevention', shot: { note: ['Scroll to the end of the terms', '→ then the consent box unlocks', 'Try it in chapter 06'] } },
];
const TRUTH = [
  { v: '17', l: 'screens in one clickable journey' },
  { v: '4 → 1', l: 'login screens merged, with inline OTP' },
  { v: '2', l: 'reusable parts carrying every trust moment' },
  { v: '0', l: 'API changes: front end only' },
];
const STORIES = [
  { q: 'Tell me about designing within hard constraints.', a: 'The APIs could not change and the product was live. So every state was designed around the data the APIs already returned, and the revamp stayed front end only.' },
  { q: 'How do you decide what not to redesign?', a: 'I mapped all 17 screens first. Fourteen needed real UI work; three did not, and I left them alone rather than redesign for the sake of it.' },
  { q: 'Where did you add friction on purpose?', a: 'Consent. The checkbox stays disabled until the borrower has scrolled to the end of the terms, because the pledge puts their investments on the line.' },
];

/* ─────────── page ─────────── */
export default function LasCase() {
  return (
    <SmoothScroll>
      <main className="fx" style={{ '--a': ACCENT }}>
        <Rail />
        <AskHero
          kicker="Fintech · case study 02"
          name="Loan Against Securities · EBIXCash"
          accent={ACCENT}
          title={<>Borrow against your portfolio, <em className="serif">without selling it.</em></>}
          plain={<>Borrow against shares and mutual funds without selling them. Shares sit in a <b>DEMAT</b> account, where the pledge is marked.</>}
          intro="Hi. This is Digital LAS, the loan-against-securities journey I revamped. Ask me something, or try the portfolio on the right."
          questions={QUESTIONS}
          Stage={PledgeStage}
          meta={[['Company', 'EBIXCash'], ['Role', 'Senior product designer · UI revamp'], ['Scope', '17 screens · web'], ['Users', 'Investors who borrow against holdings']]}
        />

        <Chapter id="l-hard" no="01" kicker="What made it hard" title={<>A live product, <em className="serif">rebuilt in place.</em></>}>
          <Hard items={[
            { p: 'APIs could not change', f: 'States designed around the real data' },
            { p: 'Already live in production', f: '17 screens mapped, 3 left untouched' },
            { p: 'Four screens just to log in', f: 'One screen, inline OTP' },
            { p: 'Partners slow, pending or failing', f: 'One status pattern for all of them' },
          ]} />
        </Chapter>

        <Chapter id="l-brief" no="02" kicker="The brief" title={<>28 pages. 17 screens. <em className="serif">One borrowing journey.</em></>}>
          <p className="lede">First job: triage. Which screens need design, which only need a check.</p>
          <div className="lx-stats">
            {[['28', 'pages of requirements'], ['17', 'screens in scope'], ['14', 'with real UI work'], ['2', 'reusable parts that did the heavy lifting']].map(([v, l]) => (
              <Reveal key={l} className="lx-stat"><b><CountUp value={v} /></b><span className="mono">{l}</span></Reveal>
            ))}
          </div>
          <div className="lx-screens">
            {SCREENS.map(([n, t, k], i) => (
              <Reveal key={n} className={`lx-screen ${k ? `is-${k}` : ''}`} delay={i * 0.025} y={10}>
                <span className="mono">{n}</span><b>{t}</b>{k === 'verify' && <em className="mono">check order only</em>}
              </Reveal>
            ))}
          </div>
        </Chapter>

        <Chapter id="l-shipped" no="03" kicker="What shipped" title={<>The revamped screens, <em className="serif">in the product.</em></>}>
          <Reveal><Shipped /></Reveal>
        </Chapter>

        <Chapter id="l-parts" no="04" kicker="Build once, use everywhere" title={<>Two parts <em className="serif">did the heavy lifting.</em></>}>
          <p className="lede">Two small parts carry the trust. Try them.</p>
          <div className="lx-parts">
            <Reveal><OtpDemo /></Reveal>
            <Reveal delay={0.1}><StatusDemo /></Reveal>
          </div>
        </Chapter>

        <Chapter id="l-journey" no="05" kicker="A journey that configures itself" title={<>The product decides the steps. <em className="serif">The design adapts.</em></>} night>
          <p className="lede">One timeline, driven by configuration. A new step is a setting, not a redesign.</p>
          <Reveal><Journey /></Reveal>
        </Chapter>

        <Chapter id="l-consent" no="06" kicker="Consent you can’t skip" title={<>Read it before <em className="serif">you agree to it.</em></>}>
          <p className="lede">Consent unlocks only after scrolling to the end.</p>
          <Reveal><Consent /></Reveal>
        </Chapter>

        <Chapter id="l-eco" no="07" kicker="The system around it" title={<>Outside partners everywhere, <em className="serif">one calm journey.</em></>}>
          <div className="lx-partners">
            <Reveal className="lx-partner is-core"><b>Digital LAS</b><span className="mono">the borrower sees only this</span></Reveal>
            {PARTNERS.map(([n, d], i) => <Reveal key={n} className="lx-partner" delay={i * 0.06}><b><Glossed text={n} /></b><span className="mono">{d}</span></Reveal>)}
          </div>
          <div className="lx-outcome">
            <p className="mono eyebrow">What I delivered</p>
            <h3 className="h3">The whole journey, <em className="serif">clickable before it was built.</em></h3>
            <p className="lede">S1 to S17 as one clickable prototype, agreed before code changed.</p>
          </div>
        </Chapter>

        <Chapter id="l-decisions" no="08" kicker="Key decisions" title={<>Four calls, <em className="serif">pinned on the screen.</em></>}>
          <Decisions items={DECISIONS} />
        </Chapter>

        <Chapter id="l-interview" no="09" kicker="Interview stories" title={<>Where this project <em className="serif">answers the hard questions.</em></>}>
          <InterviewStories items={STORIES} />
        </Chapter>

        <Chapter id="l-true" no="10" kicker="What’s true today" title={<>Agreed as a prototype, <em className="serif">built in the product.</em></>} night>
          <TrueToday items={TRUTH} />
        </Chapter>

        <Link href="/work/moneyware-one" className="fx-next night" style={{ '--n': '#6D4BD8' }}>
          <div className="wrap">
            <span className="mono">Previous fintech case study</span>
            <span className="fx-next-name">MoneyWare One →</span>
            <span className="fx-next-line">A wealth platform, redesigned from the inside.</span>
          </div>
        </Link>
      </main>
    </SmoothScroll>
  );
}
