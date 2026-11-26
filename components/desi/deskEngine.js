// The desk's behaviour, ported from the approved hero prototype.
// HeroDesk.jsx renders the markup; this file moves things around inside it.
// Every screen here is real work from this site.

const HIDE = { hide: true };
const LAYOUT = {
  none: { L1: { x: 30, y: 50, w: 490, r: -2, img: 'gamma-dash.jpg', ar: 2.05 }, L2: HIDE, P1: { x: 548, y: 64, w: 118, r: 7, img: 'gamma-phone.jpg' }, P2: HIDE, P3: HIDE, NB: { x: 30, y: 372, r: -1.8 }, CH: { x: 372, y: 440 }, BD: { x: 520, y: 346, r: 5 }, lift: [], tag: 'DRAG ANYTHING' },
  fintech: { L1: { x: 30, y: 50, w: 490, r: -2, img: 'gamma-dash.jpg', ar: 2.05 }, L2: HIDE, P1: { x: 548, y: 64, w: 118, r: 7, img: 'gamma-phone.jpg' }, P2: HIDE, P3: HIDE, NB: { x: 30, y: 372, r: -1.8 }, CH: { x: 372, y: 440 }, BD: { x: 520, y: 346, r: 5 }, lift: ['L1', 'P1'], tag: 'MONEYWARE ONE · WEB + MOBILE' },
  enterprise: { L1: { x: 18, y: 46, w: 400, r: -3, img: 'arc-cc.jpg', ar: 1.75 }, L2: { x: 206, y: 146, w: 392, r: 2.4, img: 'sd-dash.jpg', ar: 2.1, z: 2 }, P1: { x: 590, y: 30, w: 96, r: 8, img: 'arc-field-home.jpg' }, P2: HIDE, P3: HIDE, NB: { x: 26, y: 396, r: -1.8 }, CH: { x: 318, y: 478 }, BD: { x: 530, y: 352, r: 5 }, lift: ['L1', 'L2', 'P1'], tag: 'ARC · SECUREDEBT · ARC FIELD APP' },
  operations: { L1: { x: 30, y: 50, w: 470, r: -2, img: 'saksham-top.jpg', ar: 1.95 }, L2: HIDE, P1: { x: 548, y: 64, w: 118, r: 7, img: 'arc-field-target.jpg' }, P2: HIDE, P3: HIDE, NB: { x: 30, y: 372, r: -1.8 }, CH: { x: 372, y: 440 }, BD: { x: 520, y: 346, r: 5 }, lift: ['L1', 'P1'], tag: 'SAKSHAM · ARC FIELD APP' },
  mobile: { L1: { x: -60, y: -120, w: 420, r: -8, hide: true }, L2: HIDE, P1: { x: 36, y: 58, w: 150, r: -5, img: 'trumac-home.jpg' }, P2: { x: 236, y: 36, w: 150, r: 2, img: 'trumac-credit.jpg' }, P3: { x: 436, y: 62, w: 150, r: 7, img: 'troveez-a.jpg' }, NB: { x: 30, y: 398, r: -1.8 }, CH: { x: 320, y: 462 }, BD: { x: 530, y: 352, r: 5 }, lift: ['P1', 'P2', 'P3'], tag: 'TRUMAC · TROVEEZ' },
};
const NOTES = {
  none: 'Design and delivery in the same hands.<br>Verify at the source.<br>Assume nothing, on any phone.',
  fintech: "Start from the RM's day.<br>Make big numbers calm.<br>Ship the UI in code.",
  enterprise: 'Design systems for web and tablet.<br>One workflow, onboarding to payout.<br>Built for daily users.',
  operations: 'Design for the road, not the desk.<br>Proof logged from the field.<br>Assume nothing, on any phone.',
  mobile: 'Thumb first.<br>Credit you can read in one screen.<br>Verify at the source.',
  exploring: 'Just looking?<br>Drag anything on the desk.<br>It all opens into a case study.',
};
const AR = { 'gamma-dash.jpg': 2.05, 'las-product.jpg': 2.0, 'arc-cc.jpg': 1.75, 'arc-dash.jpg': 2.05, 'sd-dash.jpg': 2.1, 'saksham-top.jpg': 1.95, 'indhi-dash.jpg': 1.8 };
const POOLS = {
  none: { L1: ['gamma-dash.jpg', 'las-product.jpg'], P1: ['gamma-phone.jpg'] },
  fintech: { L1: ['gamma-dash.jpg', 'las-product.jpg'], P1: ['gamma-phone.jpg'] },
  enterprise: { L1: ['arc-cc.jpg', 'arc-dash.jpg'], L2: ['sd-dash.jpg', 'las-product.jpg'], P1: ['arc-field-home.jpg', 'arc-field-target.jpg'] },
  operations: { L1: ['saksham-top.jpg', 'arc-dash.jpg'], P1: ['arc-field-target.jpg', 'arc-field-home.jpg'] },
  mobile: { P1: ['trumac-home.jpg', 'trumac-credit.jpg'], P2: ['trumac-credit.jpg', 'trumac-home.jpg'], P3: ['troveez-a.jpg', 'indhi-phone.jpg'] },
};
const REEL = [
  { cap: 'MONEYWARE ONE · WEALTH PLATFORM', L: 'gamma-dash.jpg', ar: 2.05, P: 'gamma-phone.jpg' },
  { cap: 'DIGITAL LAS · LOAN AGAINST SECURITIES', L: 'las-product.jpg', ar: 2.0 },
  { cap: 'ARC · FIELD-FORCE OPERATING SYSTEM', L: 'arc-dash.jpg', ar: 2.05, P: 'arc-field-home.jpg' },
  { cap: 'INDHI · HOMES AND OFFICES', L: 'indhi-dash.jpg', ar: 1.8, P: 'indhi-phone.jpg' },
  { cap: 'SAKSHAM · GOVERNMENT OF INDIA', L: 'saksham-top.jpg', ar: 1.95 },
  { cap: 'SECUREDEBT · AGENT DASHBOARD', L: 'sd-dash.jpg', ar: 2.1 },
];
const DEPTH = { L1: 6, L2: 10, P1: 14, P2: 10, P3: 14, NB: 4, CH: 8, BD: 12 };
const SCATTER = { L1: [-26, -46], L2: [30, -30], P1: [44, -82], P2: [10, -60], P3: [56, -70], NB: [-34, 40], CH: [24, 64], BD: [48, -24] };
const KEYS = ['L1', 'L2', 'P1', 'P2', 'P3', 'NB', 'CH', 'BD'];
const DEVICES = ['L1', 'L2', 'P1', 'P2', 'P3'];
const SWP_TEXT = {
  L1: 'tap for next screen', L2: 'tap for next screen', P1: 'tap for next screen', P2: 'tap for next screen', P3: 'tap for next screen',
  NB: 'tap, next line', CH: 'tap',
};

export function mountDesk(root, { reduceMotion = false } = {}) {
  const $ = (s, r = root) => r.querySelector(s);
  const el = (k) => $(`[data-k="${k}"]`);
  const O = {};
  KEYS.forEach((k) => { O[k] = { el: el(k), lift: false, r: 0, s: 1, pool: null, pi: 0, swp: null }; });
  const desk = $('.dk-desk'), stage = $('.dk-stage'), tag = $('.dk-tag'), strap = $('.dk-strap');
  const timers = [];
  const cleanups = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const on = (t, ev, fn, opt) => { t.addEventListener(ev, fn, opt); cleanups.push(() => t.removeEventListener(ev, fn, opt)); };

  let current = 'none', reelTimer = null, reelI = 0, reelPaused = false, nbI = 0, NB_LINES = [];
  let mx = 0, my = 0, sy = 0, zTop = 40, drag = null, flippedOnce = false;

  // little "tap me" labels
  KEYS.forEach((k) => {
    if (!SWP_TEXT[k]) return;
    const s = document.createElement('span');
    s.className = 'dk-swp mono'; s.setAttribute('aria-hidden', 'true'); s.textContent = '↻ ' + SWP_TEXT[k];
    O[k].el.appendChild(s); O[k].swp = s;
  });
  const updSwp = (k) => { const o = O[k]; if (o.swp && o.pool) o.swp.textContent = `↻ screen ${o.pi + 1}/${o.pool.length} · tap`; };

  function setImg(k, src) {
    const box = $('.dk-imgs', O[k].el);
    if (!src || !box || box.dataset.src === src) return;
    box.dataset.src = src;
    const im = new Image(); im.alt = '';
    im.onload = () => {
      box.querySelectorAll('img').forEach((x) => { x.classList.remove('is-on'); later(() => x.remove(), 650); });
      box.appendChild(im); requestAnimationFrame(() => im.classList.add('is-on'));
    };
    im.src = '/hero/' + src;
  }
  const paint = (k) => { const o = O[k]; o.el.style.transform = `rotate(${o.r}deg) translateY(${o.lift ? -8 : 0}px) scale(${o.s * (o.lift ? 1.015 : 1)})`; };
  function place(k, c, lift, dim) {
    const o = O[k], e = o.el;
    if (c.hide) { e.classList.add('is-hide'); return; }
    e.classList.remove('is-hide');
    e.style.left = c.x + 'px'; e.style.top = c.y + 'px'; if (c.w) e.style.width = c.w + 'px'; e.style.zIndex = c.z || '';
    o.r = c.r || 0; o.s = c.s || 1; o.lift = lift;
    if (c.ar) { const s = $('.dk-scr', e); if (s) s.style.aspectRatio = c.ar; }
    if (c.img) setImg(k, c.img);
    e.classList.toggle('is-lift', lift); e.classList.toggle('is-dim', dim && !lift);
    paint(k);
  }

  // ----- notebook -----
  function renderNote() {
    const p = $('.dk-nbtext');
    p.textContent = '';
    NB_LINES.forEach((t, i) => { const s = document.createElement('span'); s.className = 'dk-ln' + (i === nbI ? ' is-act' : ''); s.textContent = t; p.appendChild(s); });
  }
  function swapNote(html) {
    const p = $('.dk-nbtext'); p.style.opacity = 0;
    later(() => { NB_LINES = html.split('<br>'); nbI = 0; renderNote(); p.style.opacity = 1; }, 220);
  }

  // ----- showreel (for "Just looking") -----
  function stopReel() { clearInterval(reelTimer); reelTimer = null; }
  function showReel(i) {
    reelI = i; const it = REEL[i];
    place('L1', { x: 30, y: 50, w: 490, r: -2, img: it.L, ar: it.ar }, true, false);
    if (it.P) place('P1', { x: 548, y: 64, w: 118, r: 7, img: it.P }, true, false); else place('P1', HIDE, false, false);
    tag.textContent = it.cap; renderDots();
  }
  function startReel() { showReel(0); if (reduceMotion) return; reelTimer = setInterval(() => { if (!reelPaused) showReel((reelI + 1) % REEL.length); }, 2800); }
  function renderDots() {
    const d = $('.dk-dots'), h = $('.dk-hint'); d.textContent = '';
    if (current !== 'exploring') { h.textContent = 'Drag anything · tap a screen to flip it · tap the badge · scroll'; return; }
    REEL.forEach((r, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = i === reelI ? 'is-on' : ''; b.setAttribute('aria-label', 'Show ' + r.cap.split(' · ')[0]);
      b.onclick = () => showReel(i); d.appendChild(b);
    });
    h.textContent = 'Hover to pause · tap the laptop for the next project · drag anything';
  }

  // ----- parallax + scroll drift -----
  const pTrans = (k) => {
    const d = DEPTH[k], p = Math.min(1, sy / (innerHeight * 0.75)), sc = SCATTER[k];
    return `${(-mx * d + sc[0] * p).toFixed(1)}px ${(-my * d + sc[1] * p).toFixed(1)}px`;
  };
  const applyTrans = () => KEYS.forEach((k) => { if (!drag || drag.k !== k) O[k].el.style.translate = pTrans(k); });
  const scale = () => stage.getBoundingClientRect().width / 700 || 1;

  function applyRole(id) {
    current = id || 'none'; stopReel();
    const key = id === 'exploring' || !id ? 'none' : id;
    const lay = LAYOUT[key];
    const lifts = id === 'exploring' ? [] : lay.lift;
    KEYS.forEach((k) => { const c = lay[k]; if (c) place(k, c, lifts.includes(k), lifts.length > 0); });
    const pl = POOLS[key] || {};
    DEVICES.forEach((k) => {
      const o = O[k];
      o.pool = id === 'exploring' ? null : (pl[k] && pl[k].length > 1 ? pl[k] : null); o.pi = 0;
      if (o.swp) o.swp.style.display = (o.pool || id === 'exploring') ? '' : 'none';
      if (o.pool) updSwp(k);
    });
    if (id === 'exploring') ['L1', 'P1'].forEach((k) => { O[k].swp.textContent = '↻ tap, next project'; O[k].swp.style.display = ''; });
    const b = lay.BD; strap.style.left = (b.x + 68) + 'px'; strap.style.top = (b.y - 56) + 'px'; strap.style.transform = `rotate(${b.r}deg)`;
    swapNote(NOTES[id || 'none']);
    tag.textContent = id === 'exploring' ? 'SHOWREEL · HOVER TO PAUSE' : lay.tag;
    if (id === 'exploring') startReel();
    renderDots(); applyTrans();
  }

  // ----- taps -----
  function tap(k) {
    if (k === 'BD') { $('.dk-flip').classList.toggle('is-back'); O.BD.el.classList.add('is-seen'); flippedOnce = true; O.BD.el.setAttribute('aria-pressed', String($('.dk-flip').classList.contains('is-back'))); return; }
    if (k === 'NB') { nbI = (nbI + 1) % NB_LINES.length; renderNote(); return; }
    if (k === 'CH') {
      const c = O.CH.el; c.classList.add('is-hot');
      c.animate([{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '9deg' }, { rotate: '-4deg' }, { rotate: '0deg' }], { duration: 650 });
      const old = tag.textContent; tag.textContent = "CHAI'S ON ME ☕";
      later(() => { c.classList.remove('is-hot'); if (tag.textContent === "CHAI'S ON ME ☕") tag.textContent = old; }, 1400); return;
    }
    const o = O[k];
    if (current === 'exploring') { showReel((reelI + 1) % REEL.length); return; }
    if (!o.pool) return;
    o.pi = (o.pi + 1) % o.pool.length; const im = o.pool[o.pi];
    if (AR[im] && k[0] === 'L') { const s = $('.dk-scr', o.el); if (s) s.style.aspectRatio = AR[im]; }
    setImg(k, im); updSwp(k);
    o.el.animate([{ transform: o.el.style.transform }, { transform: o.el.style.transform + ' scale(1.04)' }, { transform: o.el.style.transform }], { duration: 380, easing: 'ease-out' });
  }
  function moveStrap() { const e = O.BD.el; strap.style.left = (parseFloat(e.style.left) + 68) + 'px'; strap.style.top = (parseFloat(e.style.top) - 56) + 'px'; }

  KEYS.forEach((k) => {
    const e = O[k].el;
    on(e, 'pointerdown', (ev) => {
      if (e.classList.contains('is-hide')) return;
      drag = { k, sx: ev.clientX, sy: ev.clientY, ox: parseFloat(e.style.left) || 0, oy: parseFloat(e.style.top) || 0, moved: false, s: scale() };
      try { e.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    on(e, 'pointermove', (ev) => {
      if (!drag || drag.k !== k) return;
      const dx = (ev.clientX - drag.sx) / drag.s, dy = (ev.clientY - drag.sy) / drag.s;
      if (!drag.moved) { if (Math.hypot(dx, dy) < 5) return; drag.moved = true; e.classList.add('is-drag'); e.style.zIndex = ++zTop; e.style.translate = '0 0'; }
      e.style.left = Math.max(-50, Math.min(650, drag.ox + dx)) + 'px'; e.style.top = Math.max(-40, Math.min(540, drag.oy + dy)) + 'px';
      if (k === 'BD') moveStrap();
    });
    on(e, 'pointerup', () => { if (!drag || drag.k !== k) return; const d = drag; drag = null; e.classList.remove('is-drag'); if (!d.moved) tap(k); else applyTrans(); });
    on(e, 'pointercancel', () => { drag = null; e.classList.remove('is-drag'); });
    on(e, 'keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(k); } });
  });

  on(desk, 'dragstart', (e) => e.preventDefault()); // a dragged <img> would cancel our drag
  on(desk, 'mouseenter', () => { reelPaused = true; });
  on(desk, 'mouseleave', () => { reelPaused = false; mx = my = 0; applyTrans(); });
  on(desk, 'mousemove', (e) => {
    if (reduceMotion) return;
    const r = desk.getBoundingClientRect(), sc = r.width / 700 || 1;
    mx = (e.clientX - r.left) / sc / 350 - 1; my = (e.clientY - r.top) / sc / 290 - 1;
    desk.style.setProperty('--lx', (e.clientX - r.left) / sc + 'px'); desk.style.setProperty('--ly', (e.clientY - r.top) / sc + 'px'); applyTrans();
  });
  if (!reduceMotion) on(window, 'scroll', () => { sy = window.scrollY; applyTrans(); }, { passive: true });

  // the badge beckons until it has been flipped once
  const bd = O.BD.el;
  const beckon = () => { if (flippedOnce || reduceMotion || bd.matches(':hover')) return; bd.classList.remove('is-beckon'); void bd.offsetWidth; bd.classList.add('is-beckon'); };
  const beckonT = setInterval(beckon, 5200); later(beckon, 1800);
  on(bd, 'animationend', (e) => { if (e.animationName === 'dk-sway') bd.classList.remove('is-beckon'); });

  // shuffle / reset
  const rnd = (a, b) => a + Math.random() * (b - a);
  const shuf = $('.dk-shuf'), rst = $('.dk-rst');
  on(shuf, 'click', () => {
    KEYS.forEach((k) => {
      const o = O[k], e = o.el; if (e.classList.contains('is-hide')) return;
      const x = parseFloat(e.style.left) || 0, y = parseFloat(e.style.top) || 0;
      e.style.left = Math.max(-20, Math.min(640, x + rnd(-70, 70))) + 'px'; e.style.top = Math.max(-10, Math.min(520, y + rnd(-50, 50))) + 'px';
      o.r = o.r + rnd(-9, 9); e.style.zIndex = ++zTop; paint(k);
    });
    moveStrap();
    DEVICES.forEach((k) => {
      const o = O[k]; if (!o.pool || o.el.classList.contains('is-hide')) return;
      o.pi = (o.pi + 1) % o.pool.length; const im = o.pool[o.pi];
      if (AR[im] && k[0] === 'L') { const s = $('.dk-scr', o.el); if (s) s.style.aspectRatio = AR[im]; }
      setImg(k, im); updSwp(k);
    });
  });
  on(rst, 'click', () => applyRole(current === 'none' ? null : current));

  applyRole(null);

  return {
    applyRole,
    destroy() {
      stopReel(); clearInterval(beckonT); timers.forEach(clearTimeout); cleanups.forEach((f) => f());
    },
  };
}
