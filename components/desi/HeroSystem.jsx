'use client';
import { useEffect, useRef } from 'react';
import { useRole } from '@/components/RoleContext';
import { roleById } from '@/lib/roles';
import { mountSystem } from '@/components/desi/systemEngine';

// HERO, RIGHT SIDE: "every dot is a real pixel".
// Real screens from the case studies, drawn as a cloud of dots that rebuilds
// into the work that fits the visitor's role. Hovering a role chip previews it,
// picking one locks it. Hover a screen to read it at 220%, drag to turn it.
// The behaviour lives in systemEngine.js; this file is the markup and the wiring.
// The loose dots take the colour of the word in the headline blank (event 'hl-word').

export default function HeroSystem({ hoverId = null }) {
  const { role } = useRole();
  const rootRef = useRef(null);
  const engine = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    engine.current = mountSystem(rootRef.current, { reduceMotion: reduce });
    const onWord = (e) => engine.current && engine.current.tint(e.detail);
    window.addEventListener('hl-word', onWord);
    return () => { window.removeEventListener('hl-word', onWord); engine.current && engine.current.destroy(); engine.current = null; };
  }, []);

  useEffect(() => { if (engine.current) engine.current.setRole(role || null); }, [role]);

  // a short wait, so sweeping across the chips doesn't rebuild every one
  useEffect(() => {
    if (role) return undefined;
    const t = setTimeout(() => engine.current && engine.current.preview(hoverId ? roleById(hoverId) : null), 140);
    return () => clearTimeout(t);
  }, [hoverId, role]);

  return (
    <div className="sy" ref={rootRef}>
      <div className="sy-stage" role="group" aria-label="Real project screens drawn as a cloud of dots. Drag to turn them, hover to read them up close, or pick a project below.">
        <div className="sy-bleed" aria-hidden="true"><canvas className="sy-gl" /></div>
        <canvas className="sy-flat" aria-hidden="true" />
        <div className="sy-sel is-off" aria-hidden="true">
          <i /><i /><i /><i />
          <span className="sy-name" />
          <span className="sy-size mono" />
          <span className="sy-scan" />
        </div>
        <div className="sy-lens" aria-hidden="true"><span className="mono">220%</span></div>
      </div>
      <div className="sy-bar">
        <div className="sy-rail" role="group" aria-label="Projects" />
        <a className="sy-open" href="/work/moneyware-one">Open case study <span aria-hidden="true">→</span></a>
      </div>
      <p className="sy-hint mono" />
    </div>
  );
}
