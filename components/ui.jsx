'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';

// Shared building blocks for the whole site.
export const EASE = [0.22, 1, 0.36, 1];

// "*word*" → serif italic. The one typographic gesture of the site.
export function Em({ children }) {
  if (typeof children !== 'string') return children;
  const parts = children.split(/(\*[^*]+\*)/g);
  return parts.map((p, i) =>
    p.startsWith('*') && p.endsWith('*')
      ? <em key={i} className="serif">{p.slice(1, -1)}</em>
      : <span key={i}>{p}</span>
  );
}

// Fade and rise into view, once.
export function Reveal({ children, delay = 0, y = 24, className, as = 'div', amount = 0.25 }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

// A headline whose lines slide up from behind a mask.
export function MaskLines({ lines, className, delay = 0, play = true, as = 'h2' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const go = play && inView;
  const T = as;
  return (
    <T ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className="mask-inner"
            initial={{ y: '110%' }}
            animate={go ? { y: '0%' } : {}}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: EASE }}
          >
            <Em>{l}</Em>
          </motion.span>
        </span>
      ))}
    </T>
  );
}

export function BrowserFrame({ src, alt, url, tall = false, className = '' }) {
  return (
    <div className={`browser ${tall ? 'is-tall' : ''} ${className}`}>
      <div className="browser-bar" aria-hidden>
        <span /><span /><span />
        {url && <b className="mono">{url}</b>}
      </div>
      <div className="browser-view">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}

export function PhoneFrame({ src, alt, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <i className="phone-btn b1" aria-hidden /><i className="phone-btn b2" aria-hidden /><i className="phone-btn b3" aria-hidden />
      <div className="phone-screen">
        <img src={src} alt={alt} loading="lazy" />
        <i className="phone-island" aria-hidden /><i className="laptop-glare" aria-hidden />
      </div>
    </div>
  );
}

// Drag-to-compare. Keyboard: focus the handle, arrow keys move it.
export function Compare({ before, after, caption, ratio }) {
  const frame = useRef(null);
  const [pos, setPos] = useState(42);
  const [drag, setDrag] = useState(false);
  const [touched, setTouched] = useState(false);

  const fromX = useCallback((x) => {
    const r = frame.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    if (!drag) return;
    const move = (e) => fromX(e.touches ? e.touches[0].clientX : e.clientX);
    const up = () => setDrag(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchend', up);
    };
  }, [drag, fromX]);

  const start = (e) => { setDrag(true); setTouched(true); fromX(e.touches ? e.touches[0].clientX : e.clientX); };
  const key = (e) => {
    if (e.key === 'ArrowLeft') { setTouched(true); setPos((p) => Math.max(0, p - 4)); }
    if (e.key === 'ArrowRight') { setTouched(true); setPos((p) => Math.min(100, p + 4)); }
  };

  return (
    <figure className="compare">
      <div className="compare-frame" ref={frame} onMouseDown={start} onTouchStart={start} style={ratio ? { aspectRatio: ratio } : undefined}>
        <img src={after} alt="The screen after the redesign" draggable="false" loading="lazy" decoding="async" />
        <div className="compare-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={before} alt="The screen before the redesign" draggable="false" loading="lazy" decoding="async" />
        </div>
        <span className="compare-tag mono is-before">Before</span>
        <span className="compare-tag mono is-after">After</span>
        <div
          className="compare-handle"
          style={{ left: `${pos}%` }}
          role="slider" tabIndex={0} onKeyDown={key}
          aria-label="Drag to compare before and after"
          aria-valuenow={Math.round(pos)} aria-valuemin={0} aria-valuemax={100}
        >
          <span className="compare-knob">‹ ›</span>
          {!touched && <span className="compare-hint mono">Drag</span>}
        </div>
      </div>
      {caption && <figcaption className="mono cap">{caption}</figcaption>}
    </figure>
  );
}

// Mumbai time, ticking. Rendered only after mount to avoid a server/client mismatch.
export function useMumbaiTime() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

// Count up once in view. Keeps any prefix/suffix such as "80,000+".
export function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const m = String(value).match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = m ? parseInt(m[2].replace(/,/g, ''), 10) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !m) return;
    let raf; const t0 = performance.now(); const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{m[1]}{n.toLocaleString('en-IN')}{m[3]}</span>;
}

// A labelled placeholder for an image that hasn't arrived yet.
// Swap it for the real picture by filling the matching path in content/.
export function ImageSlot({ label, ratio = '16 / 10', className = '', dark = false }) {
  return (
    <div className={`slot ${dark ? 'is-dark' : ''} ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={`Image coming: ${label}`}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" /><circle cx="9" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" /><path d="M4 18l5-5 4 4 3-3 4 4" stroke="currentColor" strokeWidth="1.5" /></svg>
      <span className="mono">Image coming</span>
      <b>{label}</b>
    </div>
  );
}

// True when the visitor has asked their device for less motion.
export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setR(m.matches); on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

// A laptop: screen in a dark bezel, a thin base. For showing web work as a
// real device rather than a flat screenshot.
export function Laptop({ src, alt, className = '', scrollOnHover = false }) {
  // The screen takes the exact shape of the screenshot, so the picture always
  // fills the glass edge to edge. Pages taller than a laptop screen show their
  // top and scroll on hover.
  const img = useRef(null);
  const [fit, setFit] = useState({ ratio: 1.6, dy: 0 });
  const measure = useCallback(() => {
    const el = img.current;
    if (!el || !el.naturalWidth) return;
    const r = el.naturalWidth / el.naturalHeight;
    if (r >= 1.45) setFit({ ratio: Math.min(r, 2.2), dy: 0 });
    else setFit({ ratio: 1.6, dy: Math.max(0, (1 - r / 1.6) * 100) });
  }, []);
  useEffect(() => { measure(); }, [measure, src]);
  const tall = fit.dy > 0;
  return (
    <div className={`laptop ${scrollOnHover && tall ? 'is-scroll' : ''} ${className}`}>
      <div className="laptop-lid">
        <i className="laptop-cam" aria-hidden />
        <div className={`laptop-screen ${tall ? 'is-tall' : ''}`} style={{ aspectRatio: String(fit.ratio), '--dy': `-${fit.dy}%` }}>
          <img ref={img} src={src} alt={alt} onLoad={measure} loading="lazy" decoding="async" />
          <i className="laptop-glare" aria-hidden />
        </div>
      </div>
      <div className="laptop-base" aria-hidden><i /></div>
    </div>
  );
}
