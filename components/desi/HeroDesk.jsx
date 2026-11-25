'use client';
import { useEffect, useRef, useState } from 'react';
import { useRole } from '@/components/RoleContext';
import { PERSON } from '@/content/site';

// ADITYA'S DESK — a top-down desk. Each object is a part of the work:
// laptop = the product, phone = mobile, notebook = how I work, badge = who/where.
// Pick a role in the conversation and the matching object lifts; the rest dim.
const LIFT = {
  fintech: 'laptop',
  enterprise: 'notebook',
  operations: 'badge',
  mobile: 'phone',
};

const W = 700, H = 580;

export default function HeroDesk() {
  const { role } = useRole();
  const box = useRef(null);
  const [scale, setScale] = useState(1);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    const fit = () => {
      const w = box.current ? box.current.clientWidth : W;
      const mobile = window.innerWidth <= 760;
      const byH = mobile ? 1 : (window.innerHeight - 330) / H;
      setScale(Math.max(0.5, Math.min(1, w / (W + 14), byH)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, []);

  const lit = role ? LIFT[role.id] || null : null;
  const cls = (k) => `dk-obj dk-${k} ${lit === k ? 'is-lift' : lit ? 'is-dim' : ''}`;

  return (
    <div className="dk-wrap" ref={box} style={{ height: H * scale + 14 }}>
      <div className="dk-stage" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        <div className="dk-desk" role="img" aria-label="Aditya's desk: a laptop showing the MoneyWare One dashboard, a phone, a notebook, a cup of chai and an EBIXCash ID badge">
          <span className="dk-lab mono">ADITYA&apos;S DESK</span>

          <div className={cls('laptop')}>
            <div className="dk-lid">
              <i className="dk-cam" />
              <div className="dk-scr"><img src="/gamma/dashboard-after.png" alt="" /><b className="dk-glare" /></div>
            </div>
            <div className="dk-deck" />
            <div className="dk-under" />
          </div>

          <div className={cls('phone')}>
            <img src="/gamma/home-phone.png" alt="" />
          </div>

          <div className={cls('notebook')}>
            <small className="mono">HOW I WORK</small>
            <p><u>Design and delivery</u> in the same hands.<br />Verify at the source.<br />Assume nothing, on any phone.</p>
          </div>

          <svg className="dk-obj dk-chai" viewBox="0 0 100 100" aria-hidden>
            <ellipse cx="50" cy="82" rx="42" ry="9" fill="#0005" />
            <path d="M22 40h56l-6 38a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="#f4efe4" stroke="#161512" strokeWidth="2.5" />
            <path d="M26 52h48l-2 13H28z" fill="#c9893f" />
            <path d="M78 48c14 0 14 18 0 18" fill="none" stroke="#f4efe4" strokeWidth="3" />
            <path className="dk-steam" d="M38 28c-8-8 8-10 0-20M52 28c-8-8 8-10 0-20M64 28c-8-8 8-10 0-20" fill="none" stroke="#a39d90" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          <div className="dk-strap" aria-hidden />
          <button type="button" className={cls('badge')} onClick={() => setFlip((f) => !f)} aria-pressed={flip} aria-label="ID badge. Tap to flip">
            <span className={`dk-flip ${flip ? 'is-back' : ''}`}>
              <span className="dk-face dk-front">
                <i className="dk-top" /><i className="dk-hole" />
                <img className="dk-logo" src="/logos/ebixcash-color.png" alt="EBIXCash" />
                <span className="dk-ph" aria-hidden><span>🧑‍💻</span></span>
                <b>ADITYA DAHAKE</b>
                <em className="mono">PRODUCT DESIGNER</em>
                <em className="mono">ENTERPRISE · FINTECH</em>
                <span className="dk-bar" aria-hidden />
                <em className="mono dk-id">ID · AD-2026</em>
              </span>
              <span className="dk-face dk-backf">
                <i className="dk-top" /><i className="dk-hole" />
                <small className="mono">THE SHORT VERSION</small>
                <dl>
                  <div><dt className="mono">Experience</dt><dd>3.5+ years</dd></div>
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
  );
}
