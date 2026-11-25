'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { JOURNEY, PERSON } from '@/content/site';
import { Reveal, MaskLines, useReducedMotion } from '@/components/ui';

// THE JOURNEY — a departures board, the way every Indian station shows it.
// Black-on-yellow name board for where Aditya is now, then a flip board of
// every stop. The letters flip once when the board scrolls into view; with
// "reduce motion" on they simply appear. Screen readers get the plain text.

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function Flip({ text, go, delay = 0, still }) {
  const [out, setOut] = useState(still ? text : text.replace(/[^ ]/g, ' '));
  useEffect(() => {
    if (still) { setOut(text); return; }
    if (!go) return;
    let frame = 0; let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        frame += 1;
        setOut(text.split('').map((c, i) => {
          if (c === ' ' || frame > 6 + i) return c;
          return CHARS[(frame * 7 + i * 3) % CHARS.length];
        }).join(''));
        if (frame > 6 + text.length) clearInterval(id);
      }, 45);
    }, delay);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [go, text, delay, still]);
  return (
    <span className="flip" aria-hidden>
      {out.split('').map((c, i) => <span key={i} className={c === ' ' ? 'is-gap' : ''}>{c}</span>)}
    </span>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const go = useInView(ref, { once: true, amount: 0.35 });
  const still = useReducedMotion();
  const now = JOURNEY.find((j) => j.now);

  return (
    <section className="journey" id="journey" data-section="Journey">
      <div className="wrap">
        <div className="journey-head">
          <div>
            <Reveal as="p" className="mono eyebrow">Journey · {JOURNEY.length} stations so far</Reveal>
            <MaskLines className="h2" lines={['From Yavatmal', '*to Mumbai fintech.*']} />
          </div>
          {now && (
            <Reveal className="stn" delay={0.1}>
              <span className="stn-top mono">Now at · Mumbai</span>
              <span className="stn-hi" lang="hi">{now.hi}</span>
              <b className="stn-name">{now.station}</b>
              <span className="stn-sub mono">Platform 1 · Product design</span>
              <span className="stn-foot mono">{now.what.split(' (')[0]}</span>
            </Reveal>
          )}
        </div>

        <div className="board" ref={ref}>
          <div className="board-title mono" aria-hidden>
            <span><b>Passenger train</b> · Yavatmal → your team</span>
            <span>Halts at every station. Learned something at each.</span>
          </div>
          <div className="board-bar mono" aria-hidden>
            <span>Station</span><span>Years</span><span>What I did there</span><span>Status</span>
          </div>
          <ol className="board-rows" aria-label="Career journey">
            {JOURNEY.map((j, i) => {
              const Row = j.href ? Link : 'div';
              return (
                <li key={j.station}>
                  <Row href={j.href || undefined} className={`board-row ${j.now ? 'is-now' : ''} ${j.href ? 'is-link' : ''}`}>
                    <span className="sr">{j.station}, {j.years === '—' ? '' : j.years + ', '}{j.what}. {j.status}.</span>
                    <span className="b-stn">
                      <Flip text={j.station} go={go} delay={i * 260} still={still} />
                      {j.logo && <span className="b-sub" aria-hidden><span className="b-logo"><img src={j.logo} alt="" loading="lazy" /></span></span>}
                    </span>
                    <span className="b-yrs mono" aria-hidden>{j.years}</span>
                    <span className="b-what" aria-hidden>{j.what}</span>
                    <span className="b-status mono" aria-hidden>{j.now && <i className="b-blink" />}{j.status}{j.href && <em className="b-go"> →</em>}</span>
                  </Row>
                </li>
              );
            })}
            <li>
              <a href={PERSON.mailto} className="board-row is-next">
                <span className="sr">Next station: your team? Email Aditya.</span>
                <span className="b-stn"><Flip text="YOUR TEAM?" go={go} delay={JOURNEY.length * 260 + 200} still={still} /></span>
                <span className="b-yrs mono" aria-hidden>Next</span>
                <span className="b-what" aria-hidden>Product design, fintech or enterprise</span>
                <span className="b-status mono" aria-hidden>Boarding <em className="b-go">→</em></span>
              </a>
            </li>
          </ol>
        </div>
        <p className="mono board-note">Tap a station to open the work from that stop.</p>
      </div>
    </section>
  );
}
