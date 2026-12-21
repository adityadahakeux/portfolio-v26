// The hero's right side: real project screens drawn as a cloud of dots.
// Dots swarm in and rebuild into the work that fits the visitor's role, the sharp
// screens settle in on layers, hovering reads them at 220%, dragging turns them in 3D.
// HeroSystem.jsx renders the markup; this file draws and moves everything inside it.
// Every screen comes from a case study on this site (public/hero/sys). Keep it true.
import { DEFAULT_ORDER } from '@/lib/roles';
import { WORK } from '@/content/work';

const NAMES = Object.fromEntries(WORK.map((w) => [w.slug, w.name]));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// What the dots rebuild into: real screens from the case studies, layered in depth.
// x, y: top-left as a share of the scene box; w: share of its width; z: depth in px (+ = toward you).
const SCENES = {
  'moneyware-one': { what: "EBIXCash's wealth platform for relationship managers", href: 'moneyware-one', items: [
    { img: 'mw-hold', kind: 'web', x: 0.42, y: 0, w: 0.58, z: -150 },
    { img: 'mw-dash', kind: 'web', x: 0, y: 0.17, w: 0.8, z: 0, main: true },
    { img: 'mw-phone', kind: 'phone', x: 0.765, y: 0.25, w: 0.215, z: 95 }] },
  las: { what: 'the Digital LAS borrowing journey', href: 'las', items: [
    { img: 'las-kyc', kind: 'web', x: 0.42, y: 0, w: 0.58, z: -150 },
    { img: 'las-product', kind: 'web', x: 0, y: 0.17, w: 0.76, z: 0, main: true },
    { img: 'las-upload', kind: 'web', x: 0.6, y: 0.52, w: 0.4, z: 85 }] },
  arc: { what: 'field-force operating system, 28,000+ agents', href: 'arc', items: [
    { img: 'arc-dash', kind: 'web', x: 0.42, y: 0, w: 0.58, z: -150 },
    { img: 'arc-cc', kind: 'web', x: 0, y: 0.16, w: 0.73, z: 0, main: true },
    { img: 'arc-phone', kind: 'phone', x: 0.765, y: 0.25, w: 0.215, z: 95 }] },
  indhi: { what: 'smart-infrastructure OS, web and mobile', href: 'indhi', items: [
    { img: 'indhi-auto', kind: 'web', x: 0.42, y: 0, w: 0.58, z: -150 },
    { img: 'indhi-dash', kind: 'web', x: 0, y: 0.16, w: 0.71, z: 0, main: true },
    { img: 'indhi-phone', kind: 'phone', x: 0.765, y: 0.25, w: 0.215, z: 95 }] },
  trumac: { what: 'procurement app with a revolving credit line', href: 'trumac', items: [
    { img: 'tm-cat', kind: 'phone', x: 0.07, y: 0.07, w: 0.25, z: -120 },
    { img: 'tm-credit', kind: 'phone', x: 0.68, y: 0.07, w: 0.25, z: -120 },
    { img: 'tm-home', kind: 'phone', x: 0.355, y: 0, w: 0.29, z: 50, main: true }] },
};

export function mountSystem(root, { reduceMotion = false } = {}) {
  const q = (c) => root.querySelector(c);
  const reduce = reduceMotion;
  const offs = []; const timers = []; let rafId = 0, dead = false;
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
  const wrap = root, stage = q('.sy-stage'), cv = q('.sy-gl'), flat = q('.sy-flat');
  const sel = q('.sy-sel'), nameEl = q('.sy-name'), sizeEl = q('.sy-size'), scan = q('.sy-scan'), lensEl = q('.sy-lens');
  const rail = q('.sy-rail'), openA = q('.sy-open');
  const IM = {};
  const touch = matchMedia('(hover: none)').matches;
  const MAG = 2.2;
  let gl = null;
  if (!reduce) { try { gl = cv.getContext('webgl2', { antialias: true, premultipliedAlpha: false, alpha: true }); } catch (e) { gl = null; } }
  if (!gl) wrap.classList.add('no-gl');

  // ---- geometry ----
  // the canvas bleeds past the stage so the swarm has room; the work sits in the stage
  let W = 0, H = 0, Ws = 0, Hs = 0, dpr = 1, SW = 0, SH = 0, OX = 0, OY = 0, SOX = 0, SOY = 0, STEP = 5;
  const D = 1500; // camera distance in css px
  function measure() {
    const r = stage.getBoundingClientRect(), c = cv.getBoundingClientRect();
    Ws = Math.max(280, r.width); Hs = Math.max(240, r.height);
    W = Math.max(Ws, c.width); H = Math.max(Hs, c.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    // the work may run a little past the column, into the page margin on the right
    const room = innerWidth > 760 ? Math.max(0, Math.min(innerWidth - r.right - 12, 64)) : 0;
    SW = Math.min(room ? Ws + room : Ws * 0.96, Hs * 0.92 * 1.6); SH = SW / 1.6;
    SOX = Math.max(0, (SW - Ws) / 2); SOY = Hs * 0.01;
    OX = (r.left + r.width / 2 + SOX) - (c.left + c.width / 2);
    OY = (r.top + r.height / 2 + SOY) - (c.top + c.height / 2);
    STEP = Math.max(4, Math.round(SW / 128));
    if (!gl) { W = Ws; H = Hs; OX = SOX; OY = SOY; }
    const L = 2 * Math.min(86, SW * 0.15); lensEl.style.width = lensEl.style.height = L + 'px'; lensEl.style.margin = `${-L / 2}px 0 0 ${-L / 2}px`;
  }

  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  // one screen, drawn into its own canvas: device edge + the real screenshot
  function drawItem(it, k) {
    const c = document.createElement('canvas');
    const pw = Math.round(it.w * k), ph = Math.round(it.h * k);
    c.width = pw; c.height = ph;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    const phone = it.kind === 'phone';
    const p = (phone ? Math.max(3, it.w * 0.035) : 0) * k, rad = (phone ? it.w * 0.14 : 8) * k;
    g.fillStyle = phone ? '#0b0b0c' : '#ffffff'; rr(g, 0, 0, pw, ph, rad); g.fill();
    g.save(); rr(g, p, p, pw - 2 * p, ph - 2 * p, Math.max(2, rad - p)); g.clip();
    const im = IM[it.img], iar = im.naturalWidth / im.naturalHeight, bw = pw - 2 * p, bh = ph - 2 * p;
    let dw = bw, dh = bw / iar; if (dh < bh) { dh = bh; dw = bh * iar; }
    g.drawImage(im, p, p, dw, dh);
    g.restore();
    if (!phone) { g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 1 * k; rr(g, 0.5 * k, 0.5 * k, pw - k, ph - k, rad); g.stroke(); }
    return c;
  }
  function layout(scene) {
    return scene.items.map((it) => {
      const w = it.w * SW, im = IM[it.img];
      const ar = it.kind === 'phone' ? 1 / 2.1 : im.naturalWidth / im.naturalHeight;
      const h = w / ar;
      return { ...it, x: -SW / 2 + it.x * SW, y: -SH / 2 + it.y * SH, w, h };
    }).sort((a, b) => a.z - b.z);
  }

  // ---- scenes: sharp textures + sampled dots ----
  const cache = {};
  function buildScene(slug) {
    const scene = SCENES[slug], items = layout(scene);
    const cells = [];
    items.forEach((it) => {
      const im = IM[it.img];
      const k = Math.max(dpr, Math.min(dpr * MAG, im.naturalWidth / it.w)); // sharp enough to read under the lens
      it.canvas = drawItem(it, k);
      const cols = Math.max(2, Math.round(it.w / STEP)), rows = Math.max(2, Math.round(it.h / STEP));
      const sm = document.createElement('canvas'); sm.width = cols; sm.height = rows;
      const sc = sm.getContext('2d', { willReadFrequently: true }); sc.imageSmoothingQuality = 'high';
      sc.drawImage(it.canvas, 0, 0, cols, rows);
      const px = sc.getImageData(0, 0, cols, rows).data;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const q = (y * cols + x) * 4; if (px[q + 3] < 140) continue;
        const r = px[q] / 255, g = px[q + 1] / 255, b = px[q + 2] / 255;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b, sat = Math.max(r, g, b) - Math.min(r, g, b);
        cells.push([it.x + (x + 0.5) * it.w / cols, it.y + (y + 0.5) * it.h / rows, r, g, b, (1 - lum) * 20 + sat * 42, it.z]);
      }
    });
    let seed = slug.length * 7919 + cells.length;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    items.forEach((it) => { x0 = Math.min(x0, it.x); y0 = Math.min(y0, it.y); x1 = Math.max(x1, it.x + it.w); y1 = Math.max(y1, it.y + it.h); });
    return { slug, cells, items, box: { x0, y0, x1, y1 } };
  }
  function getScene(slug) { if (!cache[slug]) cache[slug] = buildScene(slug); return cache[slug]; }

  // ---- WebGL ----
  let qProg, pProg, pBuf, cBuf, sBuf, qLoc, pLoc, vao1, vao2;
  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function prog(vs, fs) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; }
  const PROJ = `uniform mat3 R; uniform vec2 hf; uniform vec2 off; uniform float D;
    vec4 proj(vec3 p){ vec3 q = R * p; float w = max(0.15, (D - q.z) / D); return vec4((q.x + off.x * w) / hf.x, -(q.y + off.y * w) / hf.y, 0.0, w); }`;
  function initGL() {
    // a screen (or its shadow) as a flat card in 3D; inside the lens it shows itself magnified
    qProg = prog(`#version 300 es
      in vec2 a; out vec2 v; uniform vec4 rc; uniform float z; uniform float pad; ${PROJ}
      void main(){ v = rc.xy - pad + a * (rc.zw + 2.0 * pad); gl_Position = proj(vec3(v, z)); }`,
    `#version 300 es
      precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform vec4 rc; uniform float al; uniform vec3 lens; uniform float lr; uniform float mag; uniform float z; uniform float D; uniform float shadow; uniform float rad;
      float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main(){
        vec2 c = rc.xy + rc.zw * 0.5;
        if (shadow > 0.5) { float d = box(v - c, rc.zw * 0.5, rad); o = vec4(0.0, 0.0, 0.0, al * 0.55 * (1.0 - smoothstep(-6.0, 26.0, d))); return; }
        vec2 L = lens.xy * (D - z) / D; float R0 = lr * (D - z) / D;
        float inL = lens.z * (1.0 - smoothstep(R0 - 1.5, R0, distance(v, L)));
        vec2 p = mix(v, L + (v - L) / mag, step(0.5, inL));
        vec2 uv = (p - rc.xy) / rc.zw;
        float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        vec4 col = texture(t, clamp(uv, 0.0, 1.0));
        o = vec4(col.rgb, col.a * al * inside);
      }`);
    pProg = prog(`#version 300 es
      in vec3 p; in vec4 c; in float s; out vec4 vc; uniform float ps; uniform float mode; ${PROJ}
      void main(){ float wk = step(1.0, s); vec4 g = proj(p); gl_Position = g; gl_PointSize = ps * (s - wk) / g.w; vc = c; if (abs(wk - mode) > 0.5) { vc.a = 0.0; gl_PointSize = 0.0; } }`,
    `#version 300 es
      precision mediump float; in vec4 vc; out vec4 o;
      void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.32, length(d)); if (a * vc.a < 0.01) discard; o = vec4(vc.rgb, vc.a * a); }`);
    qLoc = (n) => gl.getUniformLocation(qProg, n); pLoc = (n) => gl.getUniformLocation(pProg, n);
    vao1 = gl.createVertexArray(); gl.bindVertexArray(vao1);
    const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const al = gl.getAttribLocation(qProg, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    vao2 = gl.createVertexArray(); gl.bindVertexArray(vao2);
    pBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pBuf); let l = gl.getAttribLocation(pProg, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0);
    cBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, cBuf); l = gl.getAttribLocation(pProg, 'c'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
    sBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); l = gl.getAttribLocation(pProg, 's'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  function texFor(it) {
    if (it.tex) return it.tex;
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, it.canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    it.tex = t; return t;
  }

  // ---- particles ----
  let N = 0, perm, P, F, T, C, CF, CT, DEP, DEL, KIND, DR, sizes, cols4, M0, MC;
  let tint = [0.95, 0.93, 0.89];
  function drift(i, now) {
    const ph = DR[i * 4] + now * DR[i * 4 + 1], amp = DR[i * 4 + 2];
    return [Math.cos(ph) * amp, Math.sin(ph * 0.8) * amp * 0.6, Math.sin(ph * 0.6) * amp * 2];
  }
  function dustSpot(i) {
    const a = DR[i * 4] + DR[i * 4 + 3] * 3.1, u = DR[i * 4 + 3];
    const rx = W * 0.5 * (0.35 + 0.62 * ((i * 0.618) % 1)), ry = H * 0.5 * (0.3 + 0.62 * ((i * 0.382) % 1));
    return [Math.cos(a) * rx - OX, Math.sin(a) * ry - OY, (u - 0.5) * 560];
  }
  function alloc() {
    const cells = Math.round((SW / STEP) * (SH / STEP) * 1.25);
    N = cells + Math.round(cells * 0.14);
    P = new Float32Array(N * 3); F = new Float32Array(N * 3); T = new Float32Array(N * 3); C = new Float32Array(N * 3);
    CF = new Float32Array(N * 3); CT = new Float32Array(N * 3); DEP = new Float32Array(N); DEL = new Float32Array(N); KIND = new Uint8Array(N);
    DR = new Float32Array(N * 4); sizes = new Float32Array(N); cols4 = new Float32Array(N * 4); M0 = new Float32Array(N).fill(1); MC = new Float32Array(N).fill(1);
    perm = new Uint32Array(N); for (let i = 0; i < N; i++) perm[i] = i;
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    for (let i = 0; i < N; i++) {
      DR[i * 4] = Math.random() * 6.283; DR[i * 4 + 1] = 0.15 + Math.random() * 0.35; DR[i * 4 + 2] = 8 + Math.random() * 26; DR[i * 4 + 3] = Math.random();
      const d = dustSpot(i);
      for (let k = 0; k < 3; k++) { P[i * 3 + k] = F[i * 3 + k] = T[i * 3 + k] = d[k]; C[i * 3 + k] = CF[i * 3 + k] = CT[i * 3 + k] = tint[k]; }
    }
  }

  // ---- state ----
  let cur = null, t0 = 0, morphing = false;
  const MORPH = 1.05, SPAN = 0.62;
  let rx = 0, ry = 0, tRx = 0, tRy = 0, relief = 0, crisp = 0, swing = 0, swingDir = 1;
  let drag = null, hover = false, lx = 0, ly = 0, lensS = 0, lensT = 0, pinUntil = 0, ripple = null, lastAct = 0;
  let reel = null, reelPaused = false, previewing = null, base = DEFAULT_ORDER[0], order = DEFAULT_ORDER;

  function morphTo(slug) {
    const sc = getScene(slug);
    if (cur === sc && !morphing) return;
    const now = performance.now() / 1000;
    if (gl && N) {
      for (let i = 0; i < N; i++) {
        const v = drift(i, now), m = MC[i];
        F[i * 3] = P[i * 3] - v[0] * m; F[i * 3 + 1] = P[i * 3 + 1] - v[1] * m; F[i * 3 + 2] = P[i * 3 + 2] - v[2] * m; M0[i] = m;
        CF[i * 3] = C[i * 3]; CF[i * 3 + 1] = C[i * 3 + 1]; CF[i * 3 + 2] = C[i * 3 + 2];
      }
      const m = Math.min(sc.cells.length, N);
      for (let k = 0; k < N; k++) {
        const i = perm[k];
        if (k < m) {
          const c = sc.cells[k];
          T[i * 3] = c[0]; T[i * 3 + 1] = c[1]; T[i * 3 + 2] = c[6]; CT[i * 3] = c[2]; CT[i * 3 + 1] = c[3]; CT[i * 3 + 2] = c[4];
          DEP[i] = c[5]; KIND[i] = 1;
          DEL[i] = ((c[1] / SH) + 0.5) * SPAN + DR[i * 4 + 3] * 0.12;
        } else {
          const d = dustSpot(i); T[i * 3] = d[0]; T[i * 3 + 1] = d[1]; T[i * 3 + 2] = d[2];
          CT[i * 3] = tint[0]; CT[i * 3 + 1] = tint[1]; CT[i * 3 + 2] = tint[2];
          DEP[i] = 0; DEL[i] = DR[i * 4 + 3] * 0.35; KIND[i] = KIND[i] === 1 ? 2 : 0;
        }
      }
      sc.items.forEach(texFor);
    }
    cur = sc; t0 = now; morphing = !!gl; lastAct = now; swingDir = -swingDir;
    labelFor(slug);
  }

  function labelFor(slug) {
    const sc = getScene(slug);
    nameEl.innerHTML = `<b>${esc(NAMES[slug])}</b> · ${esc(SCENES[slug].what)}`;
    openA.href = `/work/${SCENES[slug].href}`;
    openA.firstChild.textContent = `Open ${NAMES[slug]} `;
    const { x0, y0, x1, y1 } = sc.box;
    sel.style.left = (Ws / 2 + SOX + x0) + 'px'; sel.style.top = (Hs / 2 + SOY + y0) + 'px';
    sel.style.width = (x1 - x0) + 'px'; sel.style.height = (y1 - y0) + 'px';
    tweenSize(Math.round(x1 - x0), Math.round(y1 - y0));
    scan.classList.remove('is-run'); void scan.offsetWidth; if (gl) scan.classList.add('is-run');
    [...rail.children].forEach((b) => { const on = b.dataset.s === slug; b.classList.remove('is-on'); b.setAttribute('aria-pressed', on); if (on) { void b.offsetWidth; b.classList.add('is-on'); } });
    if (!gl) {
      sel.classList.remove('is-off'); flat.style.opacity = 0;
      setTimeout(() => {
        const c = flat.getContext('2d'); flat.width = Ws * dpr; flat.height = Hs * dpr; c.clearRect(0, 0, flat.width, flat.height);
        sc.items.forEach((it) => c.drawImage(it.canvas, (Ws / 2 + SOX + it.x) * dpr, (Hs / 2 + SOY + it.y) * dpr, it.w * dpr, it.h * dpr));
        flat.style.opacity = 1;
      }, reduce ? 0 : 250);
    }
  }
  let sizeRaf = null, sw0 = 0, sh0 = 0;
  function tweenSize(w, h) {
    cancelAnimationFrame(sizeRaf); const a = sw0, b = sh0, st = performance.now();
    const step = (n) => { const k = Math.min(1, (n - st) / 700), e = 1 - Math.pow(1 - k, 3); sw0 = Math.round(a + (w - a) * e); sh0 = Math.round(b + (h - b) * e); sizeEl.textContent = `${sw0} × ${sh0}`; if (k < 1) sizeRaf = requestAnimationFrame(step); };
    sizeRaf = requestAnimationFrame(step);
  }

  function renderRail() {
    rail.innerHTML = order.map((s) => `<button type="button" data-s="${s}" aria-pressed="false">${esc(NAMES[s])}</button>`).join('');
    rail.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { stopReel(); base = b.dataset.s; morphTo(base); }));
    if (cur) [...rail.children].forEach((b) => b.classList.toggle('is-on', b.dataset.s === cur.slug));
  }
  function stopReel() { clearInterval(reel); reel = null; wrap.classList.remove('is-reel'); }
  function startReel() {
    stopReel(); if (reduce) return;
    wrap.classList.add('is-reel');
    reel = setInterval(() => { if (reelPaused || previewing) return; const i = (order.indexOf(cur.slug) + 1) % order.length; base = order[i]; morphTo(base); }, 5600);
  }

  // ---- input ----
  const local = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const toScene = (x, y) => [x - Ws / 2 - SOX, y - Hs / 2 - SOY];
  if (gl) {
    on(stage, 'pointerdown', (e) => { const [x, y] = local(e); drag = { x, y, rx, ry, moved: false, id: e.pointerId, type: e.pointerType }; });
    on(window, 'pointermove', (e) => {
      const [x, y] = local(e);
      if (e.pointerType === 'mouse') {
        const inside = x >= 0 && y >= 0 && x <= Ws && y <= Hs;
        hover = inside; reelPaused = inside; [lx, ly] = toScene(x, y);
      }
      if (drag) {
        const dx = x - drag.x, dy = y - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; pinUntil = 0; stage.classList.add('is-drag'); try { stage.setPointerCapture(drag.id); } catch (err) {} }
        if (drag.moved) { tRy = Math.max(-62, Math.min(62, drag.ry + dx * 0.32)); tRx = Math.max(-38, Math.min(38, drag.rx - dy * 0.24)); lastAct = performance.now() / 1000; }
      }
    });
    const up = (e) => {
      if (!drag) return;
      if (!drag.moved && e.type === 'pointerup') {
        const [x, y] = local(e), now = performance.now() / 1000;
        if (drag.type === 'mouse') { const [a, b] = toScene(x, y); ripple = { x: a, y: b, t: now }; lastAct = now; }
        else { [lx, ly] = toScene(x, y); pinUntil = now + 4; reelPaused = true; } // on touch, a tap drops the lens there
      }
      drag = null; stage.classList.remove('is-drag');
    };
    on(window, 'pointerup', up); on(window, 'pointercancel', up);
    on(stage, 'pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; reelPaused = false; } });
  }

  // ---- frame loop ----
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  let last = performance.now() / 1000, visible = true;
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }); io.observe(stage); offs.push(() => io.disconnect());

  function frame() {
    if (dead) return;
    rafId = requestAnimationFrame(frame);
    if (!gl || !N || !visible || document.hidden) { last = performance.now() / 1000; return; }
    const now = performance.now() / 1000, dt = Math.min(0.05, now - last); last = now;
    const mt = cur ? now - t0 : 99;
    if (morphing && mt > SPAN + 0.12 + MORPH + 0.05) morphing = false;
    const rip = ripple && now - ripple.t < 1.6 ? now - ripple.t : -1;
    if (rip < 0) ripple = null;
    const pinned = pinUntil > now;
    if (!pinned && touch) reelPaused = false;

    // camera: drag wins, then a lean toward the pointer, else a slow sway so the layers part
    if (!drag || !drag.moved) {
      if (hover) { tRy = (lx / (Ws / 2)) * 10; tRx = -(ly / (Hs / 2)) * 6; }
      else if (pinned) { tRy = 0; tRx = 0; }
      else { tRy = Math.sin(now * 0.55) * 5; tRx = Math.sin(now * 0.37) * 2.2; }
    }
    const sw = morphing ? Math.sin(Math.min(1, mt / (SPAN + MORPH + 0.1)) * Math.PI) * 22 * swingDir : 0;
    swing = damp(swing, sw, 6, dt);
    rx = damp(rx, tRx, drag && drag.moved ? 14 : 4, dt); ry = damp(ry, tRy, drag && drag.moved ? 14 : 4, dt);
    const busy = morphing || (drag && drag.moved) || rip >= 0 || Math.abs(rx) > 12 || Math.abs(ry) > 14 || now - lastAct < 0.25;
    relief = damp(relief, busy ? 1 : 0, busy ? 7 : 4.5, dt);
    crisp = damp(crisp, !busy && relief < 0.06 ? 1 : 0, busy ? 18 : 5, dt);
    const near = Math.abs(lx) < SW / 2 + 20 && Math.abs(ly) < SH / 2 + 20;
    lensT = (hover || pinned) && !busy && crisp > 0.6 && near ? 1 : 0;
    lensS = damp(lensS, lensT, 12, dt);
    sel.classList.toggle('is-off', (crisp < 0.5 && !morphing) || lensT > 0.5);
    lensEl.classList.toggle('is-on', lensT > 0.5);
    if (lensT) { lensEl.style.left = (lx + Ws / 2 + SOX) + 'px'; lensEl.style.top = (ly + Hs / 2 + SOY) + 'px'; }

    for (let i = 0; i < N; i++) {
      const i3 = i * 3;
      const k = Math.max(0, Math.min(1, (mt - DEL[i]) / MORPH)), e = ease(k);
      const m = KIND[i] === 1 ? M0[i] * (1 - e) : M0[i] + (1 - M0[i]) * e; MC[i] = m;
      const v = drift(i, now);
      const lift = morphing ? Math.sin(e * Math.PI) * (140 + DR[i * 4 + 3] * 220) : 0;
      const side = morphing ? Math.sin(e * Math.PI) * (DR[i * 4 + 3] - 0.5) * 140 : 0;
      const x = F[i3] + (T[i3] - F[i3]) * e + v[0] * m + side;
      const y = F[i3 + 1] + (T[i3 + 1] - F[i3 + 1]) * e + v[1] * m;
      let z = F[i3 + 2] + (T[i3 + 2] - F[i3 + 2]) * e + v[2] * m + lift;
      let a, s;
      if (KIND[i] === 1) {
        z += DEP[i] * relief * e;
        if (rip >= 0) { const d = Math.hypot(x - ripple.x, y - ripple.y); z += Math.sin(d * 0.055 - rip * 10) * 34 * Math.exp(-rip * 2.2) * Math.min(1, rip * 6) * Math.exp(-d / 420); }
        a = 1 - crisp; s = 1.92;
      } else { a = KIND[i] === 2 ? 0.25 + 0.75 * (1 - e) : 0.32; s = KIND[i] === 2 ? 0.42 + 0.5 * (1 - e) : 0.42; if (KIND[i] === 2 && k >= 1) KIND[i] = 0; }
      P[i3] = x; P[i3 + 1] = y; P[i3 + 2] = Math.min(z, D * 0.7);
      if (k < 1 || KIND[i] === 1) { for (let q = 0; q < 3; q++) C[i3 + q] = CF[i3 + q] + (CT[i3 + q] - CF[i3 + q]) * e; }
      else { const q = Math.min(1, dt * 2.5); for (let j = 0; j < 3; j++) C[i3 + j] += (CT[i3 + j] - C[i3 + j]) * q; }
      cols4[i * 4] = C[i3]; cols4[i * 4 + 1] = C[i3 + 1]; cols4[i * 4 + 2] = C[i3 + 2]; cols4[i * 4 + 3] = a; sizes[i] = s;
    }

    const yr = (ry + swing) * Math.PI / 180, xr = rx * Math.PI / 180;
    const cy = Math.cos(yr), sy_ = Math.sin(yr), cx = Math.cos(xr), sx = Math.sin(xr);
    const R = new Float32Array([cy, 0, -sy_, sy_ * sx, cx, cy * sx, sy_ * cx, -sx, cy * cx]); // Ry * Rx, column-major
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    pointsPass(R, 0, true); // dust behind
    if (cur && crisp > 0.01) {
      gl.useProgram(qProg); gl.bindVertexArray(vao1);
      gl.uniformMatrix3fv(qLoc('R'), false, R); gl.uniform2f(qLoc('hf'), W / 2, H / 2); gl.uniform2f(qLoc('off'), OX, OY); gl.uniform1f(qLoc('D'), D);
      gl.uniform3f(qLoc('lens'), lx, ly, lensS > 0.02 ? 1 : 0); gl.uniform1f(qLoc('lr'), Math.min(86, SW * 0.15)); gl.uniform1f(qLoc('mag'), MAG);
      gl.activeTexture(gl.TEXTURE0); gl.uniform1i(qLoc('t'), 0);
      cur.items.forEach((it) => {
        gl.uniform4f(qLoc('rc'), it.x, it.y, it.w, it.h); gl.uniform1f(qLoc('z'), it.z);
        gl.uniform1f(qLoc('rad'), it.kind === 'phone' ? it.w * 0.14 : 8);
        // soft shadow, then the screen
        gl.uniform1f(qLoc('shadow'), 1); gl.uniform1f(qLoc('pad'), 30); gl.uniform1f(qLoc('al'), crisp); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.bindTexture(gl.TEXTURE_2D, it.tex); gl.uniform1f(qLoc('shadow'), 0); gl.uniform1f(qLoc('pad'), 0); gl.uniform1f(qLoc('al'), crisp * (it.z < -60 ? 0.94 : 1));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
    }
    pointsPass(R, 1, false); // the work's own dots
    gl.bindVertexArray(null);
  }
  function pointsPass(R, mode, upload) {
    gl.useProgram(pProg); gl.bindVertexArray(vao2);
    if (upload) {
      gl.bindBuffer(gl.ARRAY_BUFFER, pBuf); gl.bufferData(gl.ARRAY_BUFFER, P, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, cBuf); gl.bufferData(gl.ARRAY_BUFFER, cols4, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.DYNAMIC_DRAW);
    }
    gl.uniformMatrix3fv(pLoc('R'), false, R); gl.uniform2f(pLoc('hf'), W / 2, H / 2); gl.uniform2f(pLoc('off'), OX, OY); gl.uniform1f(pLoc('D'), D);
    gl.uniform1f(pLoc('ps'), STEP * 0.92 * dpr); gl.uniform1f(pLoc('mode'), mode);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  // ---- boot ----
  if (!gl) q('.sy-hint').textContent = 'Pick a project to see it · every screen is real work';
  else if (touch) q('.sy-hint').textContent = 'Tap a screen to read it up close · drag sideways to turn it';
  else q('.sy-hint').textContent = 'Hover a screen to read it at 220% · drag to turn it · click for a ripple';

  function sizeCanvas() { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  function rebuild() {
    measure(); sizeCanvas();
    Object.keys(cache).forEach((k) => { if (gl) cache[k].items.forEach((it) => it.tex && gl.deleteTexture(it.tex)); delete cache[k]; });
    if (gl) alloc();
    const s = cur ? cur.slug : null; cur = null;
    if (s) { morphTo(s); t0 -= 10; morphing = false; }
  }
  function load() {
    const keys = [...new Set(Object.values(SCENES).flatMap((s) => s.items.map((i) => i.img)))];
    return Promise.all(keys.map((k) => new Promise((res) => { const im = new Image(); im.decoding = 'async'; im.onload = () => { IM[k] = im; res(); }; im.onerror = res; im.src = `/hero/sys/${k}.jpg`; })));
  }
  let rT = null, lastW = 0, lastH = 0, booted = false, wantReel = false;
  const api = {
    destroy() {
      dead = true; cancelAnimationFrame(rafId); cancelAnimationFrame(sizeRaf); clearTimeout(rT); stopReel();
      timers.forEach(clearTimeout); offs.forEach((f) => f());
      if (gl) { Object.values(cache).forEach((sc) => sc.items.forEach((it) => it.tex && gl.deleteTexture(it.tex))); }
    },
    show(slug) { stopReel(); base = slug; morphTo(slug); },
    preview(r) { if (!cur || !booted) return; previewing = r ? r.order[0] : null; morphTo(previewing || base); },
    setRole(r) {
      stopReel(); previewing = null;
      order = r ? r.order : DEFAULT_ORDER; base = order[0]; wantReel = !!(r && r.id === 'exploring');
      if (!booted) return; // boot picks these up
      renderRail(); morphTo(base);
      if (wantReel) startReel();
    },
    tint(hex) { const n = parseInt(hex.slice(1), 16); tint = [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; if (!gl || !N) return; for (let i = 0; i < N; i++) if (KIND[i] === 0) { CT[i * 3] = tint[0]; CT[i * 3 + 1] = tint[1]; CT[i * 3 + 2] = tint[2]; } },
    async boot() {
      await load();
      if (dead) return;
      measure(); lastW = Ws; lastH = Hs;
      if (gl) { try { initGL(); sizeCanvas(); alloc(); } catch (err) { console.error(err); gl = null; wrap.classList.add('no-gl'); measure(); } }
      renderRail(); booted = true;
      if (dead) return;
      if (wantReel) startReel();
      if (gl) { rafId = requestAnimationFrame(frame); timers.push(setTimeout(() => morphTo(base), 450)); } else morphTo(base);
      const ro = new ResizeObserver(() => { clearTimeout(rT); rT = setTimeout(() => { if (dead) return; const r = stage.getBoundingClientRect(); if (Math.abs(r.width - lastW) < 2 && Math.abs(r.height - lastH) < 2 && cur) return; lastW = r.width; lastH = r.height; rebuild(); }, 160); }); ro.observe(stage); offs.push(() => ro.disconnect());
    },
  };
  api.boot();
  return api;
}
