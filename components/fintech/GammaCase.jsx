'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SmoothScroll from '@/components/SmoothScroll';
import AskHero, { Chapter } from '@/components/fintech/AskHero';
import Hard from '@/components/fintech/Hard';
import Rail from '@/components/fintech/Rail';
import { Decisions, InterviewStories, TrueToday } from '@/components/Decisions';
import { ShotsBlock } from '@/components/AppJourney';
import { Compare, Reveal, EASE } from '@/components/ui';

// GAMMA — case study. Ebix's configurable wealth-management platform.
// Every screen here is a real MoneyWare One screen. The client nameplate is a
// proposal, shown with sample names.
//
// To add the old dashboard for a before/after: put the file at
// public/gamma/dashboard-before.png and set DASHBOARD_BEFORE below.
const DASHBOARD_BEFORE = '/gamma/dashboard-before.png';
const ACCENT = '#6D4BD8';

/* ─────────── hero stage: a camera over the real dashboard ─────────── */
const SPOTS = {
  what: { x: 0, y: 0, w: 100, label: null },
  dash: { x: 1, y: 10, w: 58, label: 'The whole portfolio first: value, invested, profit and loss, cash' },
  risk: { x: 57.5, y: 10, w: 42, label: 'Risk profile, score and date, checked against the portfolio' },
  goals: { x: 1, y: 61, w: 34, label: 'Goals with an end date and progress' },
  before: { x: 0, y: 0, w: 100, label: 'The live dashboard. Drag the old one in chapter 03.' },
  ship: { x: 0, y: 0, w: 100, label: null, code: true },
};
const HOTSPOTS = [
  { id: 'dash', x: 22, y: 30 },
  { id: 'risk', x: 76, y: 30 },
  { id: 'goals', x: 14, y: 88 },
];

function GammaStage({ active, onAsk }) {
  const s = SPOTS[active] || SPOTS.what;
  const scale = 100 / s.w;
  return (
    <div className="gx-stage">
      <div className="gx-bar"><span /><span /><span /><b className="mono">moneyware one · client dashboard</b></div>
      <div className="gx-view">
        <motion.div
          className="gx-cam"
          animate={{ scale, x: `${-s.x * scale}%`, y: `${-s.y * scale}%` }}
          style={{ transformOrigin: '0 0' }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <img src="/gamma/dashboard-after.png" alt="MoneyWare One client dashboard" />
        </motion.div>
        {!active && HOTSPOTS.map((h) => (
          <button key={h.id} type="button" className="gx-hot" style={{ left: `${h.x}%`, top: `${h.y}%` }} onClick={() => onAsk(h.id)} aria-label="Ask about this part">
            <i />
          </button>
        ))}
        <AnimatePresence>
          {s.label && (
            <motion.p key={active} className="gx-label" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.7 }}>{s.label}</motion.p>
          )}
          {s.code && (
            <motion.div key="code" className="gx-code mono" style={{ x: '-50%', y: '-50%' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.3 }}>
              <span className="c-dim">$ claude</span>
              <span>› Fix the Goal row on mobile. Scope: this page only.</span>
              <span className="c-ok">✓ git status checked · existing work kept</span>
              <span className="c-ok">✓ root cause found · 1 file changed</span>
              <span className="c-ok">✓ desktop unchanged · report written</span>
            </motion.div>
          )}
        </AnimatePresence>
        {!active && <span className="gx-hint mono">Ask a question, or tap a pulsing dot</span>}
      </div>
    </div>
  );
}

const QUESTIONS = [
  { id: 'what', q: 'What is MoneyWare One?', a: ['Ebix’s wealth-management platform. Investors and relationship managers use it for portfolios, funds, goals and orders.', 'I design its screens, and ship many UI changes myself in code.'], goto: 'g-hard' },
  { id: 'dash', q: 'What changed on the dashboard?', a: ['The first card answers the first question: how is my money doing? Value, invested, profit and loss, cash, and the next action beside them.'], goto: 'g-dash' },
  { id: 'risk', q: 'Where does risk show up?', a: ['On the home screen: the risk profile, its score and date, and a line saying whether the portfolio still matches it.'] },
  { id: 'goals', q: 'Where do goals fit?', a: ['On the dashboard, with each goal’s end date and progress. The conversation starts from the number.'], goto: 'g-journey' },
  { id: 'before', q: 'Show me a before and after.', a: ['Chapter 03 has the old dashboard and the live one on a drag slider.'], goto: 'g-dash' },
  { id: 'ship', q: 'How do you ship it?', a: ['A tightly scoped Claude Code prompt, run by me, diff and report read before anything is merged.'], goto: 'g-code' },
];

/* ─────────── before / after with what changed ─────────── */
const CHANGES = [
  { side: 'Before', t: '“--” and “No record found” in front of a client' },
  { side: 'Before', t: 'The same value repeated, so nothing stood out' },
  { side: 'After', t: 'Returns, AUM and expense ratio first, in one row' },
  { side: 'After', t: 'Performance charted against the benchmark' },
  { side: 'After', t: 'SIP or lumpsum, right beside the facts' },
];

/* ─────────── handoff → code ─────────── */
const OLD = ['Design in Figma', 'Write handoff notes', 'Developer interprets', 'Review finds gaps', 'Rework'];
const NEW = ['Design decision', 'Scoped prompt', 'I run it in Claude Code', 'Read the diff + report', 'Approve'];
const RULES = [
  'One page or component at a time',
  'No API or database changes',
  'Configurator workflows untouched',
  'Investment, payment and KYC logic untouched',
  'Keep everyone’s uncommitted work; no reset, no push',
  'Report: files changed, root cause, what was tested',
];
const PROMPT = [
  ['LATEST PROJECT LOCATION', '[project folder]'],
  ['1. TASK OBJECTIVE', 'Fix a mobile-only layout bug on the Investment Cart page. The “Goal” dropdown should sit on the same row as “Select All”. Desktop must stay exactly as it is.'],
  ['2. EXISTING BEHAVIOUR', 'From the attached screenshots, iPhone 16 (393 × 852).'],
  ['3. REQUIRED CHANGES', 'Mobile only. Same row, no stray indent, compact width, a clean wrap at 320px.'],
  ['5. INVESTIGATE FIRST', 'Run git status. Find the root cause before editing.'],
  ['6. SCOPE', 'This page’s component and its own styles only. No shared components.'],
  ['7. BUSINESS LOGIC', 'Do not change goal selection, Select All, APIs or checkout.'],
  ['8. GIT SAFETY', 'Preserve all staged and unstaged work. Do not commit or push.'],
  ['11. FINAL REPORT', 'Files, root cause, implementation, desktop impact, tests, limitations.'],
];

function Lanes() {
  const ref = useRef(null);
  const go = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div className="gx-lanes" ref={ref}>
      {[['Before · handoff', OLD, false], ['Now · design to code', NEW, true]].map(([label, steps, isNew]) => (
        <div key={label} className={`gx-lane ${isNew ? 'is-new' : ''}`}>
          <p className="mono">{label}</p>
          <ol>
            {steps.map((s, i) => (
              <motion.li key={s} initial={{ opacity: 0, x: -10 }} animate={go ? { opacity: 1, x: 0 } : {}} transition={{ delay: (isNew ? 0.9 : 0) + i * 0.15, duration: 0.5 }}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>{s}
                {!isNew && i === 4 && <em className="mono">↺ loops back</em>}
              </motion.li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function PromptCard() {
  const ref = useRef(null);
  const go = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div className="gx-prompt" ref={ref}>
      <div className="gx-prompt-bar mono"><span /><span /><span /><b>prompt · investment cart, mobile goal row</b></div>
      <div className="gx-prompt-body mono">
        {PROMPT.map(([h, b], i) => (
          <motion.div key={h} initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : {}} transition={{ delay: 0.2 + i * 0.22 }}>
            <b>{h}</b>
            <span>{b}</span>
          </motion.div>
        ))}
      </div>
      <p className="cap mono">A real prompt, shortened. Always 11 sections.</p>
    </div>
  );
}

/* ─────────── nameplate proposal ─────────── */
const CLIENTS = [
  { n: 'Rhea Shah', id: '104', profiles: ['All profiles', 'Rhea Shah', 'Shah Family HUF'] },
  { n: 'Arjun Rao', id: '231', profiles: ['All profiles', 'Arjun Rao'] },
  { n: 'Arjun Rao', id: '587', profiles: ['All profiles', 'Arjun Rao', 'Rao Holdings'] },
];
function Nameplate() {
  const [cur, setCur] = useState({ c: CLIENTS[0], p: 'All profiles' });
  const [step, setStep] = useState(0); // 0 closed, 1 client, 2 profile
  const [pick, setPick] = useState(null);
  const [toast, setToast] = useState(false);
  const confirm = (p) => {
    setCur({ c: pick, p }); setStep(0); setToast(true);
    setTimeout(() => setToast(false), 3200);
  };
  return (
    <div className="gx-np">
      <div className="gx-np-head">
        <span className="gx-np-logo mono">moneyware one</span>
        <motion.div className="gx-np-plate" animate={toast ? { boxShadow: ['0 0 0 0 rgba(30,154,84,0)', '0 0 0 6px rgba(30,154,84,.25)', '0 0 0 0 rgba(30,154,84,0)'] } : {}} transition={{ duration: 1.4 }}>
          <span className="mono">Viewing client</span>
          <b>{cur.c.n}</b>
          <span className="mono">Client ID {cur.c.id} · {cur.p}</span>
          <button type="button" onClick={() => { setStep(1); setPick(null); }}>Change</button>
        </motion.div>
        <span className="gx-np-me mono">DU</span>
      </div>
      <AnimatePresence>
        {toast && <motion.div className="gx-np-toast" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>You are now viewing {cur.c.n} · Client ID {cur.c.id}</motion.div>}
      </AnimatePresence>
      <div className="gx-np-body">
        <AnimatePresence mode="wait">
          {step === 0 && <motion.p key="0" className="gx-np-idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>The dashboard for {cur.c.n}. Try <b>Change</b> in the header.</motion.p>}
          {step === 1 && (
            <motion.div key="1" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
              <p className="mono gx-np-step">Step 1 of 2 · Choose client</p>
              {CLIENTS.map((c) => (
                <button key={c.id} type="button" className="gx-np-row" onClick={() => { setPick(c); setStep(2); }}>
                  <b>{c.n}</b><span className="mono">Client ID {c.id}</span>
                </button>
              ))}
            </motion.div>
          )}
          {step === 2 && pick && (
            <motion.div key="2" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
              <p className="mono gx-np-step">Step 2 of 2 · Choose profile for {pick.n} ({pick.id})</p>
              {pick.profiles.map((p) => <button key={p} type="button" className="gx-np-row" onClick={() => confirm(p)}><b>{p}</b><span className="mono">View →</span></button>)}
              <button type="button" className="btn-text mono" onClick={() => setStep(1)}>← Back</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="cap mono">A header proposal, with sample names. Same name, different client ID.</p>
    </div>
  );
}

/* ─────────── key decisions + interview stories ─────────── */
const DECISIONS = [
  { d: 'Lead every screen with the answer, and keep the detail one step away.', why: 'Relationship managers read these screens with the client sitting beside them. The first question is always how the money is doing.', cost: 'Secondary widgets moved down or behind a tap. Some users lose one-glance access to data they rarely need.', principle: 'Aesthetic and minimalist design', shot: { src: '/gamma/dashboard-after.png', kind: 'browser', x: 10, y: 28 } },
  { d: 'Design patterns with variants, not one-off screens.', why: 'Every client runs a differently configured MoneyWare One.', cost: 'Less freedom on any single screen. Each design has to hold up across every configuration, not just the one in front of me.', principle: 'Consistency and standards', shot: { src: '/gamma/dashboard-after.png', kind: 'browser', x: 31, y: 53 } },
  { d: 'Ship UI changes myself, through scoped prompts in Claude Code.', why: 'Designs waited for handover, and every handover lost detail.', cost: 'Strict guardrails: one page or component at a time, and no API, payment, KYC or configurator logic. Bigger changes still go to engineering.', shot: { note: ['$ claude › one page, one scoped prompt', '✓ git status checked · existing work kept', '✓ root cause found · 1 file changed', '✓ diff and report read before merge'] } },
  { d: 'Propose a client nameplate that is always in the header.', why: 'Many clients a day, some with the same name. Acting in the wrong portfolio is the costliest mistake on the platform.', cost: 'Permanent space in the header, plus a two-step switch. Shown here as a proposal.', principle: 'Error prevention', shot: { src: '/gamma/dashboard-after.png', kind: 'browser', x: 77, y: 5 } },
];
const TRUTH = [
  { v: 'Live', l: 'in daily use by relationship managers' },
  { v: '2', l: 'core screens rebuilt: client dashboard and fund factsheet' },
  { v: '6', l: 'steps in the investor journey, plan to track' },
  { v: '11', l: 'sections in every prompt I ship UI changes with' },
];
const STORIES = [
  { q: 'How do you work with engineering?', a: 'For UI changes I write an eleven-section prompt, run it in Claude Code, and read the diff and report before anything is merged. The guardrails keep business logic out of my hands on purpose.' },
  { q: 'How do you design for a high-stakes mistake?', a: 'The nameplate proposal: the client name and ID are always visible, and switching takes two deliberate steps with a confirmation, because two clients can share a name.' },
  { q: 'What do you do when you are the only designer?', a: 'I write the options, trade-offs and decision down, so product and engineering can challenge them, and I design patterns with variants so one design holds across every client configuration.' },
];

/* ─────────── page ─────────── */
export default function GammaCase() {
  return (
    <SmoothScroll>
      <main className="fx" style={{ '--a': ACCENT }}>
        <Rail />
        <AskHero
          kicker="Fintech · case study 01"
          name="MoneyWare One · EBIXCash"
          logo="/moneyware/logo.png"
          accent={ACCENT}
          title={<>A wealth platform, <em className="serif">redesigned from the inside.</em></>}
          plain={<>Software that banks and wealth firms use to manage their clients’ money: portfolios, mutual funds, goals and reports, in one place. Relationship managers use it every day with clients beside them.</>}
          intro="Hi. This is MoneyWare One, the wealth-management platform I design at EBIXCash. Ask me anything below, and watch the screen."
          questions={QUESTIONS}
          Stage={GammaStage}
          meta={[['Company', 'EBIXCash Technologies'], ['Role', 'Senior product designer'], ['Product', 'Wealth management · mutual funds'], ['Status', 'Ongoing']]}
        />

        <Chapter id="g-hard" no="01" kicker="What made it hard" title={<>One platform, many clients, <em className="serif">one designer.</em></>}>
          <Hard items={[
            { p: 'Every client configured differently', f: 'Patterns with variants, not one-off screens' },
            { p: 'Read with the client sitting beside', f: 'Decisions first, detail one step away' },
            { p: 'The only designer', f: 'Options, trade-offs, decisions written down' },
            { p: 'Designs waited for handover', f: 'I ship the UI myself through Claude Code' },
          ]} />
        </Chapter>

        <Chapter id="g-rebuilt" no="02" kicker="One screen, rebuilt" title={<>The fund factsheet, <em className="serif">before and after.</em></>}>
          <p className="lede">Read in front of a client deciding where to invest. Drag the handle.</p>
          <Reveal className="gx-compare"><Compare before="/gamma/factsheet-before.png" after="/gamma/factsheet-after.png" caption="MoneyWare One · fund factsheet · advisor-facing" /></Reveal>
          <div className="gx-changes">
            {CHANGES.map((c, i) => (
              <Reveal key={i} className={`gx-change is-${c.side.toLowerCase()}`} delay={i * 0.06} y={14}>
                <span className="mono">{c.side}</span><p>{c.t}</p>
              </Reveal>
            ))}
          </div>
        </Chapter>

        {DASHBOARD_BEFORE && (
          <Chapter id="g-dash" no="03" kicker="The dashboard" title={<>The client dashboard, <em className="serif">before and after.</em></>}>
            <p className="lede gx-dash-lede">The first screen after login. Drag to compare.</p>
            <Reveal className="gx-compare"><Compare before={DASHBOARD_BEFORE} after="/gamma/dashboard-after.png" caption="MoneyWare One · client dashboard" ratio="1920 / 936" /></Reveal>
            <ul className="gx-dash-notes">
              <li><b>The answer first</b>Value, P&amp;L, cash and the next action, together<span className="mono gx-pr">Visibility of system status</span></li>
              <li><b>Risk on the home screen</b>Profile, score, and whether the portfolio fits it<span className="mono gx-pr">Recognition rather than recall</span></li>
              <li><b>Widgets with real numbers</b>Counts, amounts, labelled cards<span className="mono gx-pr">Aesthetic and minimalist design</span></li>
            </ul>
          </Chapter>
        )}

        <Chapter id="g-journey" no="04" kicker="The investor journey" title={<>Plan, profile, pick, compare, <em className="serif">manage, track.</em></>}>
          <Reveal><ShotsBlock b={{ product: 'MoneyWare One', items: [
            { tab: 'Plan', who: 'Step 1 · Financial planning', src: '/moneyware/planning.png', url: 'moneyware one · financial planning', text: 'Four steps, about eight minutes, saved as you go.' },
            { tab: 'Risk profile', who: 'Step 2 · Investment personality', src: '/moneyware/risk.png', url: 'moneyware one · risk profile', text: 'Score, range and suggested allocation on one screen.' },
            { tab: 'Explore', who: 'Step 3 · Fund explorer', src: '/moneyware/explorer.png', url: 'moneyware one · fund explorer', text: 'Filter, sort, check overlap, invest from the row.' },
            { tab: 'Compare', who: 'Step 4 · Fund compare', src: '/moneyware/compare.png', url: 'moneyware one · fund compare', text: 'Up to four funds side by side.' },
            { tab: 'Manage', who: 'Step 5 · Investment management', src: '/moneyware/holdings.png', url: 'moneyware one · investment management', text: 'Holdings, transactions, SIP, STP and SWP in one place.' },
            { tab: 'Track', who: 'Step 6 · Portfolio insights', src: '/moneyware/insights.png', url: 'moneyware one · portfolio insights', text: 'Returns against the benchmark, by asset class.' },
          ] }} /></Reveal>
        </Chapter>

        <Chapter id="g-code" no="05" kicker="How it ships" title={<>From Figma handoff <em className="serif">to shipping it myself.</em></>} night>
          <p className="lede">I write the prompt, run it in Claude Code, and review what changed.</p>
          <Lanes />
          <div className="gx-code-grid">
            <PromptCard />
            <div className="gx-rules">
              <p className="mono eyebrow">The guardrails in every prompt</p>
              <ul>{RULES.map((r, i) => <Reveal as="li" key={r} delay={i * 0.06} y={8}><i>✓</i>{r}</Reveal>)}</ul>
            </div>
          </div>
        </Chapter>

        <Chapter id="g-plate" no="06" kicker="A detail that matters" title={<>Always know <em className="serif">whose portfolio you’re in.</em></>}>
          <p className="lede">Many clients a day. The wrong one is the costliest mistake.</p>
          <Reveal><Nameplate /></Reveal>
        </Chapter>

        <Chapter id="g-decisions" no="07" kicker="Key decisions" title={<>Four calls, <em className="serif">pinned on the screen.</em></>}>
          <Decisions items={DECISIONS} />
        </Chapter>

        <Chapter id="g-interview" no="08" kicker="Interview stories" title={<>Where this project <em className="serif">answers the hard questions.</em></>}>
          <InterviewStories items={STORIES} />
        </Chapter>

        <Chapter id="g-true" no="09" kicker="What’s true today" title={<>Live, used daily, <em className="serif">still moving.</em></>} night>
          <TrueToday items={TRUTH} />
        </Chapter>

        <Link href="/work/las" className="fx-next night" style={{ '--n': '#0E8A6A' }}>
          <div className="wrap">
            <span className="mono">Next fintech case study</span>
            <span className="fx-next-name">Loan Against Securities →</span>
            <span className="fx-next-line">Borrow against your portfolio without selling it.</span>
          </div>
        </Link>
      </main>
    </SmoothScroll>
  );
}
