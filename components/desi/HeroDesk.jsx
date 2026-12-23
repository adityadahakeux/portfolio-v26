'use client';
import { useEffect, useRef, useState } from 'react';
import { useRole } from '@/components/RoleContext';
import { mountDesk } from '@/components/desi/deskEngine';

// ADITYA'S DESK. Every object is part of the work: laptop = the product,
// phone = mobile, notebook = how I work, badge = who and where.
// Pick a role in the conversation and the desk re-arranges itself. Drag things
// around, tap a screen to flip to the next one, tap the badge to turn it over.
// The behaviour lives in deskEngine.js; this file is the markup and the wiring.

const W = 700, H = 580;

export default function HeroDesk() {
  const { role } = useRole();
  const wrapRef = useRef(null);
  const rootRef = useRef(null);
  const engine = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const fit = () => {
      const w = wrapRef.current ? wrapRef.current.clientWidth : W;
      const mobile = window.innerWidth <= 760;
      const byH = mobile ? 1 : (window.innerHeight - 330) / H;
      setScale(Math.max(0.5, Math.min(1, w / (W + 14), byH)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    engine.current = mountDesk(rootRef.current, { reduceMotion: reduce });
    return () => { engine.current && engine.current.destroy(); engine.current = null; };
  }, []);

  useEffect(() => {
    if (engine.current) engine.current.applyRole(role ? role.id : null);
  }, [role]);

  const screen = (k, label) => ({ 'data-k': k, role: 'button', tabIndex: 0, 'aria-label': label });

  return (
    <div className="dk-root" ref={rootRef}>
      <div className="dk-wrap" ref={wrapRef} style={{ height: H * scale + 14 }}>
        <div className="dk-stage" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <div className="dk-desk" role="group" aria-label="Aditya's desk. A laptop and phones showing real project screens, a notebook, a cup of chai and an EBIXCash ID badge. Everything can be dragged or tapped.">
            <i className="dk-lamp" aria-hidden="true" />
            <span className="dk-lab mono" aria-hidden="true">ADITYA&apos;S DESK</span>
            <span className="dk-tag mono" aria-live="polite">DRAG ANYTHING</span>

            {['L1', 'L2'].map((k) => (
              <div key={k} className="dk-obj dk-laptop" {...screen(k, 'Laptop showing a project screen. Press to show the next screen.')}>
                <div className="dk-lid"><i className="dk-cam" /><div className="dk-scr"><div className="dk-imgs" /><b className="dk-glare" /></div></div>
                <div className="dk-deck" /><div className="dk-under" />
              </div>
            ))}
            {['P1', 'P2', 'P3'].map((k) => (
              <div key={k} className="dk-obj dk-phone" style={{ width: 118 }} {...screen(k, 'Phone showing a project screen. Press to show the next screen.')}>
                <div className="dk-scr"><div className="dk-imgs" /></div>
              </div>
            ))}

            <div className="dk-obj dk-notebook" {...screen('NB', 'Notebook with how I work. Press to highlight the next line.')}>
              <small className="mono">HOW I WORK</small>
              <p className="dk-nbtext" />
            </div>

            <svg className="dk-obj dk-chai" data-k="CH" role="button" tabIndex={0} aria-label="Cup of chai. Press for a sip." viewBox="0 0 100 100">
              <ellipse cx="50" cy="82" rx="42" ry="9" fill="#0005" />
              <path d="M22 40h56l-6 38a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="#f4efe4" stroke="#161512" strokeWidth="2.5" />
              <path d="M26 52h48l-2 13H28z" fill="#c9893f" />
              <path d="M78 48c14 0 14 18 0 18" fill="none" stroke="#f4efe4" strokeWidth="3" />
              <path className="dk-steam" d="M38 28c-8-8 8-10 0-20M52 28c-8-8 8-10 0-20M64 28c-8-8 8-10 0-20" fill="none" stroke="#a39d90" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            <div className="dk-strap" aria-hidden="true" />
            <button type="button" className="dk-obj dk-badge" data-k="BD" aria-pressed="false" aria-label="ID badge. Press to flip it over.">
              <span className="dk-cue" aria-hidden="true">
                <b>TAP TO FLIP</b>
                <svg viewBox="0 0 34 22"><path d="M2 4C14 0 24 6 30 16" fill="none" stroke="#FF5A28" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" /><path d="M23 15l8 3-1-9" fill="none" stroke="#FF5A28" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="dk-flip">
                <span className="dk-face">
                  <i className="dk-top" /><i className="dk-hole" />
                  <img className="dk-logo" src="/logos/ebixcash-color.png" alt="EBIXCash" />
                  <span className="dk-ph" aria-hidden="true"><span>🧑‍💻</span></span>
                  <b>ADITYA DAHAKE</b>
                  <em className="mono dk-role">SENIOR PRODUCT DESIGNER</em>
                  <em className="mono">ENTERPRISE · FINTECH</em>
                  <span className="dk-bar" aria-hidden="true" />
                  <em className="mono dk-id">ID · AD-2026</em>
                </span>
                <span className="dk-face dk-backf">
                  <i className="dk-top" /><i className="dk-hole" />
                  <small className="mono">THE SHORT VERSION</small>
                  <dl>
                    <div><dt className="mono">Experience</dt><dd>4 years</dd></div>
                    <div><dt className="mono">Now</dt><dd>EBIXCash</dd></div>
                    <div><dt className="mono">Based</dt><dd>Mumbai</dd></div>
                  </dl>
                  <span className="dk-cv mono">Tap to flip back</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div className="dk-dots" />
      <div className="dk-tools">
        <button type="button" className="dk-shuf">⤨ Shuffle the desk</button>
        <button type="button" className="dk-rst">Reset</button>
      </div>
      <p className="dk-hint mono" />
    </div>
  );
}
