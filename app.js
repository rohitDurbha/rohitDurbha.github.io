
(() => {
  const root = document.documentElement;
  const cv = document.getElementById('field');
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const TAU = Math.PI * 2;

  /* ---------- build the page from content.js ---------- */
  const S = window.SITE;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cells = (fill, of) => '<div class="cells" style="grid-template-columns:repeat(' + of + ',1fr);max-width:' + (of * 1.16).toFixed(2) + 'rem">' +
    Array.from({ length: of }, (_, i) => '<i' + (i < fill ? ' class="on"' : '') + '></i>').join('') + '</div>';
  const stat = s => '<div class="stat"><dd>' + esc(s.value) + '</dd><dt>' + esc(s.label) + '</dt>' + (s.fill != null ? cells(s.fill, s.of || 20) : '') + '</div>';
  const slot = (fig, accent, cls) => '<div class="slot' + (cls ? ' ' + cls : '') + '" data-fig="' + esc(fig) + '" data-accent="' + esc(accent) + '" aria-hidden="true"></div>';
  const ext = 'target="_blank" rel="noopener"';
  const shortUrl = u => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const KIND = { analytics: ['Analytics', ' dia'], research: ['Research', ' tri'], build: ['Build', ''] };

  /* every entry with a live preview gets one of these records */
  const PV = [];
  const pvSlot = (e) => {
    const p = e.preview, idx = PV.length;
    PV.push({
      url: p.url, title: e.title,
      frames: p.frames.map(f => ({ label: f.label, image: f.image, ink: f.ink, tex: null, tw: 0, th: 0, ratio: 1 })),
      fi: 0, pt: 0, sc: 0, mix: 0, rev: 0, L: -1, hoverM: false, focus: false, touch: false, hover: false, loaded: false, crispOn: false
    });
    return '<div class="slot pvslot" data-fig="preview" data-pv="' + idx + '" data-accent="' + esc(e.accent) + '">' +
      '<a class="pv" href="' + esc(p.url) + '" ' + ext + ' aria-label="Open the live ' + esc(e.title) + ' site"><span class="pv-crisp">' +
      p.frames.map((f, k) => '<img alt="" decoding="async" data-src="' + esc(f.image) + '"' + (k === 0 ? ' class="on"' : '') + '>').join('') +
      '</span></a><p class="pv-cap" aria-hidden="true"><span class="pv-dots">' +
      p.frames.map((f, k) => '<i' + (k === 0 ? ' class="on"' : '') + '></i>').join('') +
      '</span><span class="pv-url">' + esc(shortUrl(p.url)) + '</span><span class="pv-tab">' + esc(p.frames[0].label) + '</span></p></div>';
  };

  (function render() {
    const h = [];
    h.push('<section class="entry hero"><div class="copy"><h1 data-morph="pointer">' + esc(S.name) + '</h1>' +
      '<p class="lede">' + esc(S.hero.lede) + '</p><p>' + esc(S.hero.intro) + '</p><div class="actions">' +
      '<a class="btn" href="#' + esc(S.entries[0].id) + '"><span class="glyph"></span>See the work</a>' +
      '<a class="btn tri-first" href="' + esc(S.resume) + '" ' + ext + '><span class="glyph tri"></span>Read my resume</a>' +
      '</div></div>' + slot(S.hero.figure, S.hero.accent) + '</section>');

    S.entries.forEach((e, i) => {
      const k = KIND[e.kind] || KIND.build;
      const links = e.links || (e.link ? [e.link] : []);
      h.push('<section class="entry' + (i % 2 === 0 ? ' flip' : '') + '" id="' + esc(e.id) + '" style="--accent:var(--' + esc(e.accent) + ')"><div class="copy">' +
        '<p class="tagline"><span class="glyph' + k[1] + '"></span>' + k[0] + ' entry ' + String(i + 1).padStart(3, '0') + '</p>' +
        '<h2 data-morph>' + esc(e.title) + '</h2><p>' + esc(e.body) + '</p>' +
        (e.stats && e.stats.length ? '<dl class="stats">' + e.stats.map(stat).join('') + '</dl>' : '') +
        (e.stack ? '<p class="stack">' + esc(e.stack) + '</p>' : '') +
        (links.length ? '<p class="links">' + links.map(l => '<a href="' + esc(l.url) + '" ' + ext + '>' + esc(l.label) + '</a>').join('') + '</p>' : '') +
        '</div>' + (e.preview && e.preview.frames && e.preview.frames.length ? pvSlot(e) : slot(e.figure, e.accent)) + '</section>');
    });

    if (S.more && S.more.items.length) {
      h.push('<section class="more" id="more"><h2 data-morph>' + esc(S.more.title) + '</h2><ul class="rows">' +
        S.more.items.map(m => '<li><a href="' + esc(m.url) + '" ' + ext + '><span class="name">' + esc(m.name) + '</span><span class="what">' + esc(m.what) + '</span><span class="kind">' + (/github\.com/.test(m.url) ? 'Code' : 'Live site') + '</span></a></li>').join('') +
        '</ul></section>');
    }

    const w = S.work;
    h.push('<section class="work" id="' + esc(w.id) + '" style="--accent:var(--' + esc(w.accent) + ')">' +
      '<div class="work-head"><p class="tagline"><span class="glyph"></span>' + esc(w.role) + ', ' + esc(w.place) + '</p>' +
      '<h2 data-morph>' + esc(w.company) + '</h2>' +
      '<div class="months">' + cells(w.months, w.months) + '<span>' + esc(w.dates) + '</span></div>' +
      '<p>' + esc(w.intro) + '</p></div>' +
      '<div class="work-grid"><ul class="threads">' +
      w.threads.map((t, i) => '<li class="thread' + (i === 0 ? ' open' : '') + '" data-fig="' + esc(t.figure) + '">' +
        '<button type="button" aria-expanded="' + (i === 0) + '" aria-controls="thread-' + i + '"><span class="val">' + (t.value ? esc(t.value) : '') + '</span><span class="ttl">' + esc(t.title) + '</span><span class="glyph"></span></button>' +
        '<div class="panel" id="thread-' + i + '"><div><div class="inner">' + slot(t.figure, w.accent, 'mslot') +
        '<p>' + esc(t.body) + '</p>' + (t.label ? '<p class="lab">' + esc(t.label) + '</p>' : '') +
        (t.caption ? '<p class="cap">' + esc(t.caption) + '</p>' : '') +
        '</div></div></div></li>').join('') +
      '</ul>' + slot(w.threads[0].figure, w.accent, 'wslot') + '</div>' +
      '<div class="work-foot"><div><h3>Toolkit</h3><dl class="kit">' +
      w.toolkit.map(k => '<div><dt>' + esc(k.group) + '</dt><dd>' + esc(k.items) + '</dd></div>').join('') + '</dl></div>' +
      '<div><h3>Education</h3><div class="school">' +
      w.education.map(e => '<p>' + esc(e) + '</p>').join('') + '</div></div></div></section>');

    const o = S.offHours;
    h.push('<section class="entry flip" id="' + esc(o.id) + '" style="--accent:var(--' + esc(o.accent) + ')"><div class="copy"><h2 data-morph>' + esc(o.title) + '</h2>' +
      o.paragraphs.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>' + slot(o.figure, o.accent) + '</section>');

    const c = S.contact, short = u => u.replace(/^https?:\/\/(www\.)?/, '');
    h.push('<section class="entry" id="' + esc(c.id) + '" style="--accent:var(--' + esc(c.accent) + ')"><div class="copy"><h2 data-morph>' + esc(c.title) + '</h2><p>' + esc(c.body) + '</p><div class="contact-links">' +
      '<a href="mailto:' + esc(c.email) + '"><span class="glyph"></span>' + esc(c.email) + '</a>' +
      '<a href="' + esc(c.linkedin) + '" ' + ext + '><span class="glyph"></span>LinkedIn<small>' + esc(short(c.linkedin)) + '</small></a>' +
      '<a href="' + esc(c.github) + '" ' + ext + '><span class="glyph"></span>GitHub<small>' + esc(short(c.github)) + '</small></a>' +
      '<a href="' + esc(S.resume) + '" ' + ext + '><span class="glyph"></span>Resume<small>PDF</small></a>' +
      '</div></div>' + slot(c.figure, c.accent) + '</section>');

    document.getElementById('top').innerHTML = h.join('');
    document.getElementById('me-name').textContent = S.name;
    document.getElementById('foot').textContent = S.name + ', ' + new Date().getFullYear();
    const nav = [];
    [['analytics', 'Analytics'], ['research', 'Research'], ['build', 'Builds']].forEach(([kind, label]) => {
      const first = S.entries.find(e => e.kind === kind);
      if (first) nav.push([label, first.id]);
    });
    nav.push(['Experience', w.id], [o.title, o.id], ['Contact', c.id]);
    document.getElementById('nav').innerHTML = nav.map(n => '<a href="#' + esc(n[1]) + '">' + esc(n[0]) + '</a>').join('');
  })();

  /* ---------- Bayer matrix ---------- */
  function bayer(n) {
    let m = [[0]];
    for (let s = 1; s < n; s *= 2) {
      const nx = Array.from({ length: s * 2 }, () => []);
      for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
        const v = 4 * m[y][x];
        nx[y][x] = v; nx[y][x + s] = v + 2; nx[y + s][x] = v + 3; nx[y + s][x + s] = v + 1;
      }
      m = nx;
    }
    return m;
  }
  const BM = bayer(8), THR = new Float32Array(64);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) THR[y * 8 + x] = (BM[y][x] + 0.5) / 64;

  /* ---------- hashing and noise ---------- */
  function hash(x, y) {
    let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  const sstep = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const clamp = (x, a, b) => x < a ? a : (x > b ? b : x);
  let seed = 7;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(TAU * rnd());

  /* ---------- figures: each returns a function of (u, v) in 0..1 ---------- */
  const CL = [[.2, .68], [.38, .3], [.58, .62], [.8, .26], [.84, .74]];
  const PTS = [];
  CL.forEach((c, k) => { for (let i = 0; i < 11; i++) PTS.push([c[0] + gauss() * .055, c[1] + gauss() * .07, rnd() * TAU, k]); });
  const HOT = [[.1, .38, .075], [.43, .64, .09], [.6, .16, .08], [.83, .52, .085]];
  const ROUTE = [[.06, .9], [.2, .74], [.25, .5], [.42, .36], [.6, .42], [.73, .27], [.94, .1]];

  const SEGC = [[.26, .3, .5, .5], [.72, .28, .56, .44], [.3, .74, .44, .56], [.74, .72, .5, .58]];
  const SEGP = [];
  SEGC.forEach(c => { for (let i = 0; i < 13; i++) SEGP.push([c[0] + gauss() * .07, c[1] + gauss() * .075]); });

  /* team seasons around a fitted line, and facilities that did or did not release */
  const REG = [];
  for (let i = 0; i < 46; i++) { const x = .1 + .82 * rnd(); REG.push([x, .12 + .66 * (x - .1) / .82 + gauss() * .07]); }
  const LOGP = [];
  for (let i = 0; i < 60; i++) { const x = .07 + .86 * rnd(), p = 1 / (1 + Math.exp(-(x - .52) * 11)); LOGP.push([x, rnd() < p ? 1 : 0, rnd()]); }

  /* stars placed in a deep box in front of the camera for the night sky */
  const STAR3 = [];
  for (let i = 0; i < 1400; i++) STAR3.push([rnd() * 2 - 1, rnd() * 2 - 1, rnd(), rnd() * 9000]);

  /* the background world: a tiling height map of cloud banks, flown over as the page scrolls */
  const MAPN = 512, MAPM = MAPN - 1;
  let HMAP = null, SMAP = null;
  function pnoise(x, y, p) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % p) + p) % p, y0 = ((yi % p) + p) % p, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
    const a = hash(x0, y0 + 77), b = hash(x1, y0 + 77), c = hash(x0, y1 + 77), d = hash(x1, y1 + 77);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function buildWorld() {
    HMAP = new Float32Array(MAPN * MAPN); SMAP = new Float32Array(MAPN * MAPN);
    for (let y = 0, i = 0; y < MAPN; y++) for (let x = 0; x < MAPN; x++, i++) {
      const n = pnoise(x / 32, y / 32, 16) * .6 + pnoise(x / 12.8, y / 12.8, 40) * .3 + pnoise(x / 5.12, y / 5.12, 100) * .1;
      HMAP[i] = Math.pow(sstep(.18, .86, n), 1.6);
    }
    /* light from the upper left */
    const LX = -.6, LY = .25, LZ = .76, LN = Math.hypot(LX, LY, LZ);
    for (let y = 0, i = 0; y < MAPN; y++) for (let x = 0; x < MAPN; x++, i++) {
      const gx = HMAP[y * MAPN + ((x + 1) & MAPM)] - HMAP[y * MAPN + ((x - 1) & MAPM)];
      const gy = HMAP[((y + 1) & MAPM) * MAPN + x] - HMAP[((y - 1) & MAPM) * MAPN + x];
      const nx = -gx * 6, ny = -gy * 6, nl = Math.hypot(nx, ny, 1);
      SMAP[i] = clamp((nx * LX + ny * LY + LZ) / (nl * LN), 0, 1);
    }
  }
  let YBUF = null, ROWY = null;

  const FIGS = {
    signal: (t, a, du, dv) => (u, v) => {
      const y = .5 + .2 * Math.sin(TAU * (1.3 * u - t * .12)) + .07 * Math.sin(TAU * (3.1 * u + t * .07));
      const d = v - y;
      const side = sstep(0, .1, u) * sstep(0, .1, 1 - u);
      if (Math.abs(d) < Math.max(.012, dv * 1.3)) return side > .5 ? 1 : side * 1.6;
      return d > 0 ? .72 * Math.exp(-d * 4.2) * side : 0;
    },
    bars: (t) => {
      const s = .5 - .5 * Math.cos(t * .55);
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        const f = u * 20, i = Math.floor(f), fr = f - i;
        if (fr < .16 || fr > .84) return 0;
        const h = .05 + .85 * Math.exp(-i * .27);
        if (yv < h) return 1;
        const top = h < .74 ? h + (.74 - h) * s : h;
        return yv < top ? .42 : 0;
      };
    },
    scatter: (t, a) => {
      const P = PTS.map(p => [p[0] + .006 * Math.sin(t * .7 + p[2]), p[1] + .006 * Math.cos(t * .6 + p[2])]);
      const q = P[2], r = P[36];
      const sx = (r[0] - q[0]) * a, sy = r[1] - q[1], sl = sx * sx + sy * sy;
      const pulse = .035 + .012 * Math.sin(t * 2.2);
      return (u, v) => {
        let val = 0;
        for (let k = 0; k < CL.length; k++) {
          const dx = (u - CL[k][0]) * a, dy = v - CL[k][1];
          val += .3 * Math.exp(-(dx * dx + dy * dy) / .022);
        }
        for (let i = 0; i < P.length; i++) {
          const dx = (u - P[i][0]) * a, dy = v - P[i][1], d2 = dx * dx + dy * dy;
          if (d2 < .00035) { val = 1; break; }
        }
        if (val < 1) {
          const px = (u - q[0]) * a, py = v - q[1];
          const h = Math.min(1, Math.max(0, (px * sx + py * sy) / sl));
          const ex = px - sx * h, ey = py - sy * h;
          if (ex * ex + ey * ey < .00003 && Math.sin(h * 60 - t * 4) > 0) val = 1;
          const rx = (u - r[0]) * a, ry = v - r[1], rd = Math.sqrt(rx * rx + ry * ry);
          if (Math.abs(rd - pulse) < .005) val = 1;
        }
        return Math.min(1, val);
      };
    },
    boot: (t, a, du) => {
      const k = Math.floor(t / 1.3), fr = sstep(0, 1, t / 1.3 - k);
      const hs = [];
      for (let i = 0; i < 28; i++) {
        const x = (i + .5) / 28, g = Math.exp(-((x - .5) ** 2) / (2 * .135 * .135));
        const j = hash(i, k) + (hash(i, k + 1) - hash(i, k)) * fr;
        hs.push(.84 * g * (.72 + .5 * j) + .02);
      }
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        if ((Math.abs(u - .3) < du || Math.abs(u - .7) < du) && ((v * 22) % 1) > .5) return 1;
        const f = u * 28, i = Math.floor(f), frc = f - i;
        if (i < 0 || i > 27 || frc < .12 || frc > .88) return 0;
        if (yv < hs[i]) return (u > .3 && u < .7) ? .95 : .3;
        return 0;
      };
    },
    grid: (t, a, du, dv) => {
      const s = ((t * .22) % 1.3) - .15;
      return (u, v) => {
        let x = u, y = v;
        if (a > 1) x = (u - .5) * a + .5; else y = (v - .5) / a + .5;
        const band = .28 * Math.exp(-((y - s) ** 2) / .003);
        if (x < 0 || x > 1 || y < 0 || y > 1) return 0;
        if (Math.abs(y - s) < dv * 1.2) return 1;
        const fx = x * 4, fy = y * 4, cx = Math.floor(fx), cy = Math.floor(fy);
        const ox = fx - cx, oy = fy - cy;
        if (ox < .12 || ox > .88 || oy < .12 || oy > .88) return band;
        const k = cy * 4 + cx;
        if (k === 6 || k === 13) return (ox < .2 || ox > .8 || oy < .2 || oy > .8) ? .9 : band * .6;
        return Math.min(1, .92 + band);
      };
    },
    route: (t, a) => {
      const R = ROUTE.map(p => [p[0] * a, p[1]]);
      const seg = []; let total = 0;
      for (let i = 0; i < R.length - 1; i++) {
        const dx = R[i + 1][0] - R[i][0], dy = R[i + 1][1] - R[i][1], l = Math.hypot(dx, dy);
        seg.push([R[i][0], R[i][1], dx, dy, l * l, total, l]); total += l;
      }
      const prog = Math.min(1, ((t * .13) % 1.35)) * total;
      const end = R[R.length - 1];
      return (u, v) => {
        const x = u * a;
        let val = 0;
        for (let i = 0; i < HOT.length; i++) {
          const dx = x - HOT[i][0] * a, dy = v - HOT[i][1];
          val += .78 * Math.exp(-(dx * dx + dy * dy) / (2 * HOT[i][2] * HOT[i][2]));
        }
        for (let i = 0; i < seg.length; i++) {
          const s = seg[i], px = x - s[0], py = v - s[1];
          const h = Math.min(1, Math.max(0, (px * s[2] + py * s[3]) / s[4]));
          const ex = px - s[2] * h, ey = py - s[3] * h;
          if (ex * ex + ey * ey < .00009 && s[5] + h * s[6] <= prog) return 1;
        }
        if (Math.abs(x - R[0][0]) < .028 && Math.abs(v - R[0][1]) < .028) return 1;
        const tx = Math.abs(x - end[0]), ty = v - end[1];
        if (ty > -.035 && ty < .03 && tx < (ty + .035) * .55) return 1;
        return Math.min(.8, val);
      };
    },
    regression: (t, a, du, dv) => {
      const prog = sstep(0, .7, (t * .1) % 1.4), bw = .08 * (.9 + .1 * Math.sin(t * .8));
      const lw = Math.max(.015, dv * 1.8), aw = Math.max(.01, du * 1.6);
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        if (u < .05) return u > .05 - aw ? 1 : 0;
        for (let i = 0; i < REG.length; i++) if (Math.abs((u - REG[i][0]) * a) < .012 && Math.abs(yv - REG[i][1]) < .012) return .95;
        const d = Math.abs(yv - (.12 + .66 * (u - .1) / .82));
        if (u > .08 && u < .08 + .86 * prog && d < lw) return 1;
        return d < bw * (1 + 1.6 * (u - .52) * (u - .52)) ? .3 : 0;
      };
    },
    logistic: (t, a, du, dv) => {
      const p = u => 1 / (1 + Math.exp(-(u - .52) * 11));
      const sw = .12 + .76 * (.5 - .5 * Math.cos(t * .32)), swy = .1 + .72 * p(sw);
      const pulse = .024 + .008 * Math.sin(t * 2.4), lw = Math.max(.014, dv * 1.8);
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        for (let i = 0; i < LOGP.length; i++) {
          const q = LOGP[i], qy = q[1] ? .875 + .05 * q[2] : .035 + .03 * q[2];
          if (Math.abs((u - q[0]) * a) < .013 && Math.abs(yv - qy) < .013) return q[1] ? .95 : .5;
        }
        const c = .1 + .72 * p(u);
        if (Math.abs(yv - c) < lw) return 1;
        if (Math.abs(u - sw) < Math.max(du, .004) && yv < .84 && ((v * 22) % 1) > .5) return 1;
        const sx = (u - sw) * a, sy = yv - swy;
        if (Math.abs(Math.sqrt(sx * sx + sy * sy) - pulse) < .005) return 1;
        return yv < c && yv > .08 ? .16 : 0;
      };
    },
    ab: (t) => {
      const lift = .1 + .1 * (.5 - .5 * Math.cos(t * .5)), mc = .36, mt = mc + lift;
      const g = (x, m) => .78 * Math.exp(-((x - m) ** 2) / (2 * .085 * .085));
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        const hc = g(u, mc), ht = g(u, mt);
        if (Math.abs(yv - hc) < .009) return 1;
        if (yv < ht) return yv < hc ? .95 : .62;
        if (yv < hc) return .2;
        return 0;
      };
    },
    season: (t, a, du) => {
      const lift = .2 * (.85 + .15 * Math.sin(t * .6));
      const sea = u => .3 + .1 * Math.sin(TAU * 2.4 * u + t * .25) + .03 * Math.sin(TAU * 5.3 * u);
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        const s = sea(u), act = s + lift * sstep(.54, .64, u);
        if (Math.abs(u - .54) < du && ((v * 22) % 1) > .5) return 1;
        if (Math.abs(yv - act) < .01) return 1;
        if (u > .54) {
          if (Math.abs(yv - s) < .008 && ((u * 34) % 1) > .45) return 1;
          if (yv < act && yv > s) return .9;
        }
        return yv < s ? .26 : 0;
      };
    },
    forecast: (t, a, du) => {
      const base = u => .2 + .36 * u + .05 * Math.sin(TAU * 3 * u) + .02 * Math.sin(TAU * 7 * u + 1);
      const breathe = .85 + .15 * Math.sin(t * .7), p = (t * .1) % 1.25;
      const pts = [];
      for (let k = 0; k < 9; k++) {
        const pu = .59 + k * .045, w = (pu - .55) * .5;
        if ((pu - .55) / .45 < p) pts.push([pu, base(pu) + (hash(k, 3) - .5) * 1.1 * w]);
      }
      return (u, v) => {
        const yv = .96 - v;
        if (yv < 0) return yv > -.012 ? 1 : 0;
        const b = base(u);
        if (Math.abs(u - .55) < du && ((v * 22) % 1) > .5) return 1;
        if (u < .55) return Math.abs(yv - b) < .01 ? 1 : (yv < b ? .26 : 0);
        for (let i = 0; i < pts.length; i++) if (Math.abs((u - pts[i][0]) * a) < .016 && Math.abs(yv - pts[i][1]) < .016) return 1;
        const w = (u - .55) * .5 * breathe + .012, d = Math.abs(yv - b);
        if (d < .008 && ((u * 40) % 1) > .5) return 1;
        if (d < w) return .5 - .32 * (d / w);
        return yv < b ? .12 : 0;
      };
    },
    segments: (t, a) => {
      const e = sstep(0, 1, Math.min(1, ((t * .12) % 1.4) / .8));
      const C = SEGC.map(c => [(c[0] + (c[2] - c[0]) * (1 - e)) * a, c[1] + (c[3] - c[1]) * (1 - e)]);
      const P = SEGP.map(p => [p[0] * a, p[1]]);
      const LV = [.2, .32, .44, .56];
      return (u, v) => {
        const x = u * a;
        for (let i = 0; i < P.length; i++) { const dx = x - P[i][0], dy = v - P[i][1]; if (dx * dx + dy * dy < .00024) return 1; }
        let d1 = 9, d2 = 9, k = 0;
        for (let i = 0; i < 4; i++) {
          const dx = x - C[i][0], dy = v - C[i][1], d = dx * dx + dy * dy;
          if (d < d1) { d2 = d1; d1 = d; k = i; } else if (d < d2) d2 = d;
        }
        const cx = Math.abs(x - C[k][0]), cy = Math.abs(v - C[k][1]);
        if ((cx < .034 && cy < .007) || (cy < .034 && cx < .007)) return 1;
        if (Math.sqrt(d2) - Math.sqrt(d1) < .014) return 0;
        return LV[k] * Math.exp(-d1 / .075);
      };
    },
    turnaround: (t, a, du) => {
      const ph = (t * .11) % 1.3;
      const rows = [];
      for (let i = 0; i < 5; i++) {
        const L = .5 + .38 * hash(i, 2), e = sstep(0, 1, ph * 1.7 - i * .13);
        rows.push([.1 + i * .175, L, L * (1 - .25 * e)]);
      }
      return (u, v) => {
        if (Math.abs(u - .06) < du * 1.2 && v > .03 && v < .95) return 1;
        const x = u - .07;
        if (x < 0) return 0;
        for (let i = 0; i < 5; i++) {
          const dy = v - rows[i][0];
          if (dy > -.045 && dy < -.02) return x < rows[i][1] ? .4 : 0;
          if (dy > -.005 && dy < .07) return x < rows[i][2] ? .97 : (x < rows[i][1] ? .1 : 0);
        }
        return 0;
      };
    },
    trails: (t, a) => {
      const ph = (t * .05) % 1, len = .12 + 2.4 * sstep(0, .85, ph), fade = 1 - sstep(.88, 1, ph);
      return (u, v) => {
        const hy = .86 + .035 * Math.sin(u * 9) + .018 * Math.sin(u * 23 + 1);
        if (v > hy) return .55;
        const dx = (u - .5) * a, dy = v - .6, r = Math.sqrt(dx * dx + dy * dy);
        if (r < .006) return 1;
        const f = r / .017, ring = Math.floor(f);
        if (f - ring > .42) return 0;
        const h = hash(ring, 11);
        if (h > .62) return 0;
        let ang = Math.atan2(dy, dx) - hash(ring, 5) * TAU - t * .04;
        ang = ((ang % TAU) + TAU) % TAU;
        return ang < len * (.5 + hash(ring, 9)) ? (.3 + .7 * hash(ring, 3)) * fade : 0;
      };
    }
  };
  /* how far each figure rises out of its page, in slot heights */
  const DEPTH = { signal: .24, trails: .05, scatter: .16, route: .16, segments: .12, regression: .16, logistic: .16 };

  /* ---------- theme colors ---------- */
  const NAMES = ['dot', 'star', 'lilac', 'mint', 'peach', 'sky', 'butter', 'rose', 'star'];
  const cur = NAMES.map(() => [0, 0, 0]), tgt = NAMES.map(() => [0, 0, 0]);
  let dark = 0, darkT = 0, colorsReady = false;
  /* the sky turns half a circle, always the same way, every time the theme changes */
  let rot = null, rotFrom = 0, rotTo = 0, rotT0 = 0, lastD = -1;
  function isDark() {
    const a = root.getAttribute('data-theme');
    return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function readColors() {
    const cs = getComputedStyle(root);
    NAMES.forEach((n, i) => {
      const h = cs.getPropertyValue('--' + n).trim().replace('#', '');
      tgt[i] = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
      if (!colorsReady) cur[i] = tgt[i].slice();
    });
    darkT = isDark() ? 1 : 0;
    if (!colorsReady) dark = darkT;
    if (rot === null) { rot = rotFrom = rotTo = darkT ? Math.PI : 0; }
    else if (darkT !== lastD) { rotFrom = rot; rotTo += Math.PI; rotT0 = performance.now(); }
    lastD = darkT;
    colorsReady = true;
    const lab = document.getElementById('theme-label'), g = document.querySelector('#theme .glyph');
    lab.textContent = darkT ? 'Light' : 'Dark';
    g.classList.toggle('tri', !!darkT);
    document.getElementById('theme').setAttribute('aria-label', darkT ? 'Switch to light theme' : 'Switch to dark theme');
    dirty = true;
  }
  document.getElementById('theme').addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('rd-theme', next); } catch (e) {}
  });
  try { const s = localStorage.getItem('rd-theme'); if (s === 'dark' || s === 'light') root.setAttribute('data-theme', s); } catch (e) {}
  new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);

  /* ---------- canvas state ---------- */
  let W, H, PX, img, buf, val, col, dirty = true;
  let MASKS = [], maskPX = 0;
  function makeMasks() {
    /* ordered dither masks, used to dissolve a live screenshot in and out */
    if (maskPX === PX) return;
    maskPX = PX; MASKS = [];
    const c = document.createElement('canvas'); c.width = c.height = 8 * PX;
    const g = c.getContext('2d');
    for (let L = 0; L <= 64; L++) {
      g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#000';
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (BM[y][x] < L) g.fillRect(x * PX, y * PX, PX, PX);
      MASKS.push(c.toDataURL());
    }
    PV.forEach(P => { P.L = -1; });
  }
  function resize() {
    /* size the canvas from the real viewport so drawing lines up with the page on phones */
    const vw = document.documentElement.clientWidth || innerWidth, vhh = innerHeight;
    const px = vw < 720 ? 3 : 4, w = Math.ceil(vw / px), h = Math.ceil(vhh / px);
    if (w === W && h === H && px === PX) return;
    PX = px; W = w; H = h;
    cv.width = W; cv.height = H;
    cv.style.width = W * PX + 'px'; cv.style.height = H * PX + 'px';
    img = ctx.createImageData(W, H);
    buf = new Uint32Array(img.data.buffer);
    val = new Float32Array(W * H); col = new Uint8Array(W * H);
    makeMasks();
    dirty = true;
  }
  addEventListener('resize', resize);
  if (window.visualViewport) visualViewport.addEventListener('resize', resize);

  const slots = [...document.querySelectorAll('.slot')].map((el, i) => ({
    el, fig: el.dataset.fig, ci: Math.max(0, NAMES.indexOf(el.dataset.accent)), hero: i === 0, sw: 1, next: null,
    yaw: 0, pitch: .5, k: i * 1.7, G: null,
    pv: el.dataset.pv != null ? PV[+el.dataset.pv] : null
  }));
  const morphs = [...document.querySelectorAll('[data-morph]')].map(el => ({ el, v: 25, pointer: el.dataset.morph === 'pointer' }));
  const copies = [...document.querySelectorAll('.copy, .rows, .work-head, .threads, .work-foot, .pv-cap')];
  const readout = document.getElementById('readout');
  const navLinks = [...document.querySelectorAll('header nav a')];

  let mx = -9999, my = -9999, mxs = -9999, mys = -9999, mAmt = 0, mAmtT = 0;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; mAmtT = 1; dirty = true; }, { passive: true });
  addEventListener('pointerleave', () => { mAmtT = 0; });
  const touchEnd = e => { if (e.pointerType !== 'mouse') mAmtT = 0; };
  addEventListener('pointerup', touchEnd, { passive: true });
  addEventListener('pointercancel', touchEnd, { passive: true });
  document.addEventListener('mouseleave', () => { mAmtT = 0; });
  addEventListener('scroll', () => { dirty = true; }, { passive: true });

  /* ---------- live previews ---------- */
  const AS = 1.5, WINH = 1 / AS;   /* the preview window is a 3:2 browser view onto the page */
  const TEXW = 240;
  function loadInk(P, fr) {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => {
      const tw = TEXW, th = Math.max(1, Math.round(im.naturalHeight * tw / im.naturalWidth));
      const c = document.createElement('canvas'); c.width = tw; c.height = th;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(im, 0, 0, tw, th);
      const d = g.getImageData(0, 0, tw, th).data, ink = new Float32Array(tw * th);
      if (fr.ink) {
        for (let i = 0; i < ink.length; i++) ink[i] = d[i * 4] / 255;
      } else {
        /* no ink file: read the screenshot itself, dark marks on light pages and light marks on dark ones */
        let sum = 0;
        for (let i = 0; i < ink.length; i++) sum += (.2126 * d[i * 4] + .7152 * d[i * 4 + 1] + .0722 * d[i * 4 + 2]) / 255;
        const light = sum / ink.length > .5;
        for (let i = 0; i < ink.length; i++) {
          const r = d[i * 4] / 255, gg = d[i * 4 + 1] / 255, b = d[i * 4 + 2] / 255;
          const L = .2126 * r + .7152 * gg + .0722 * b, C = Math.max(r, gg, b) - Math.min(r, gg, b);
          ink[i] = Math.pow(clamp(((light ? 1 - L - .05 : L - .06) * 1.3) + C * .5, 0, 1), .85);
        }
      }
      fr.tex = ink; fr.tw = tw; fr.th = th; fr.ratio = th / tw;
      dirty = true;
    };
    im.src = fr.ink || fr.image;
  }
  function loadPreview(P, crisp) {
    if (!P.loaded) { P.loaded = true; P.frames.forEach(fr => loadInk(P, fr)); }
    if (crisp && !P.crispOn) { P.crispOn = true; P.imgs.forEach(im => { if (!im.src) im.src = im.dataset.src; }); }
  }
  slots.forEach(s => {
    const P = s.pv;
    if (!P) return;
    P.slot = s;
    P.link = s.el.querySelector('.pv');
    P.crisp = s.el.querySelector('.pv-crisp');
    P.imgs = [...P.crisp.querySelectorAll('img')];
    P.tab = s.el.querySelector('.pv-tab');
    P.cap = s.el.querySelector('.pv-cap');
    P.dots = [...s.el.querySelectorAll('.pv-dots i')];
    P.box = '';
    s.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { P.hoverM = true; loadPreview(P, true); dirty = true; } });
    s.el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { P.hoverM = false; dirty = true; } });
    P.link.addEventListener('focus', () => { P.focus = true; loadPreview(P, true); dirty = true; });
    P.link.addEventListener('blur', () => { P.focus = false; dirty = true; });
  });
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const P = slots.find(s => s.el === e.target).pv; loadPreview(P, false); near.unobserve(e.target); } }), { rootMargin: '900px 0px' });
    const close = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const P = slots.find(s => s.el === e.target).pv; loadPreview(P, true); close.unobserve(e.target); } }), { rootMargin: '200px 0px' });
    slots.forEach(s => { if (s.pv) { near.observe(s.el); close.observe(s.el); } });
  } else PV.forEach(P => loadPreview(P, true));
  function showFrame(P, k) {
    P.tab.textContent = P.frames[k].label;
    P.dots.forEach((d, i) => d.classList.toggle('on', i === k));
  }
  function inkAt(fr, u, v, sc) {
    const tex = fr.tex;
    if (!tex) return 0;
    const tw = fr.tw, tx = (u * tw) | 0, ty = ((sc + v * WINH) * tw) | 0;
    if (tx < 0 || tx >= tw || ty < 0 || ty >= fr.th) return 0;
    return tex[ty * tw + tx];
  }

  /* ---------- 3D: figures rise out of the page and every slot is seen through a moving camera ---------- */
  const D3 = 2.8, LL = Math.hypot(-.35, .3, .89), LIT = [-.35 / LL, .3 / LL, .89 / LL];
  /* the relief currently being drawn, kept in plain variables for speed */
  let gH, gT, gX = 0, gY = 0, gHX = 0, gHY = 0, gHM = 0, gCW = 0, gCH = 0, lT = 0, lXP = 0, lXN = 0, lYP = 0, lYN = 0;
  function castRelief(ox, oy, oz, dx, dy, dz) {
    let t0 = -1e9, t1 = 1e9, ax = 2, ex = 2, ta, tb, q;
    if (dx > 1e-9 || dx < -1e-9) {
      ta = (-gHX - ox) / dx; tb = (gHX - ox) / dx; if (ta > tb) { q = ta; ta = tb; tb = q; }
      if (ta > t0) { t0 = ta; ax = 0; } if (tb < t1) { t1 = tb; ex = 0; }
    } else if (ox < -gHX || ox > gHX) return 0;
    if (dy > 1e-9 || dy < -1e-9) {
      ta = (-gHY - oy) / dy; tb = (gHY - oy) / dy; if (ta > tb) { q = ta; ta = tb; tb = q; }
      if (ta > t0) { t0 = ta; ax = 1; } if (tb < t1) { t1 = tb; ex = 1; }
    } else if (oy < -gHY || oy > gHY) return 0;
    if (dz > 1e-9 || dz < -1e-9) {
      ta = -oz / dz; tb = (gHM - oz) / dz; if (ta > tb) { q = ta; ta = tb; tb = q; }
      if (ta > t0) { t0 = ta; ax = 2; } if (tb < t1) { t1 = tb; ex = 2; }
    } else if (oz < 0 || oz > gHM) return 0;
    if (t0 >= t1 || t1 < 0) return 0;
    const px = ox + dx * t0, py = oy + dy * t0;
    let i = Math.floor((px + gHX) / gCW), j = Math.floor((py + gHY) / gCH);
    if (i < 0) i = 0; else if (i >= gX) i = gX - 1;
    if (j < 0) j = 0; else if (j >= gY) j = gY - 1;
    const sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1, adx = dx * sx, ady = dy * sy;
    const tdx = adx > 1e-9 ? gCW / adx : 1e9, tdy = ady > 1e-9 ? gCH / ady : 1e9;
    let tmx = adx > 1e-9 ? t0 + (sx > 0 ? (i + 1) * gCW - gHX - px : px - (i * gCW - gHX)) / adx : 1e9;
    let tmy = ady > 1e-9 ? t0 + (sy > 0 ? (j + 1) * gCH - gHY - py : py - (j * gCH - gHY)) / ady : 1e9;
    let t = t0, face = ax;
    for (let n = 0; n < 600; n++) {
      const k = j * gX + i, hc = gH[k];
      const tn = tmx < tmy ? (tmx < t1 ? tmx : t1) : (tmy < t1 ? tmy : t1);
      if (hc > 0) {
        if (oz + dz * t <= hc) {
          if (face === 2) { const tv = gT[k] * (.82 + .45 * lT); return tv > .9 ? 1 : tv; }
          return gT[k] * (.1 + .62 * (face === 0 ? (sx > 0 ? lXN : lXP) : (sy > 0 ? lYN : lYP)));
        }
        if (oz + dz * tn <= hc) { const tv = gT[k] * (.82 + .45 * lT); return tv > .9 ? 1 : tv; }
      }
      if (tn >= t1) return 0;
      if (tmx < tmy) { i += sx; t = tmx; tmx += tdx; face = 0; if (i < 0 || i >= gX) return 0; }
      else { j += sy; t = tmy; tmy += tdy; face = 1; if (j < 0 || j >= gY) return 0; }
    }
    return 0;
  }
  function buildRelief(s, f, gx, gy, A, k, hm, rise, samples) {
    if (!s.G || s.G.gx !== gx || s.G.gy !== gy) s.G = { gx, gy, h: new Float32Array(gx * gy), t: new Float32Array(gx * gy) };
    const G = s.G, qx = .25 / gx, qy = .25 / gy;
    for (let j = 0, n = 0; j < gy; j++) {
      const v = (j + .5) / gy;
      for (let i = 0; i < gx; i++, n++) {
        const u = (i + .5) / gx;
        let m = f(u - qx, v - qy), c = f(u + qx, v + qy);
        if (c > m) m = c;
        if (samples > 2) { c = f(u + qx, v - qy); if (c > m) m = c; c = f(u - qx, v + qy); if (c > m) m = c; }
        if (m > 1) m = 1;
        G.t[n] = m;
        G.h[n] = m < .05 ? 0 : hm * (.08 + .92 * m * m * m) * rise;
      }
    }
    gH = G.h; gT = G.t; gX = gx; gY = gy;
    gHX = A * k / 2; gHY = k / 2; gHM = hm; gCW = A * k / gx; gCH = k / gy;
  }

  /* adaptive quality: coarser voxels if the device falls behind */
  let cost = 8, coarse = false, lastSc = scrollY / 4, sunX = 0, sunY = 0, moonX = 0, moonY = 0, sunR = 0, moonR = 0;
  const t0 = performance.now();
  let last = t0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (reduce && !dirty) return;
    dirty = false;
    const work0 = performance.now();
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
    const t = reduce ? 8 : (now - t0) / 1000;
    const load = reduce ? 1 : sstep(0, 1, (t - .25) / 2.6);
    const vh = innerHeight;

    /* ease theme colors and pointer */
    for (let i = 0; i < NAMES.length; i++) for (let c = 0; c < 3; c++) cur[i][c] += (tgt[i][c] - cur[i][c]) * (reduce ? 1 : .07);
    dark += (darkT - dark) * (reduce ? 1 : .07);
    if (mxs < -999) { mxs = mx; mys = my; }
    mxs += (mx - mxs) * .18; mys += (my - mys) * .18; mAmt += (mAmtT - mAmt) * .08;
    const pal = cur.map(c => (255 << 24) | (Math.round(c[2]) << 16) | (Math.round(c[1]) << 8) | Math.round(c[0]));
    const pmx = mxs / PX, pmy = mys / PX, PR = 34, PR2 = PR * PR;
    const flick = Math.floor(t * 14);
    const ptrX = mAmt > .01 ? (mxs / innerWidth - .5) * mAmt : 0;

    /* base field: a 3D landscape of ridge lines under an open sky, flown over as the page scrolls */
    if (!HMAP) buildWorld();
    if (!YBUF || YBUF.length !== W) { YBUF = new Int32Array(W); ROWY = new Float32Array(W); }
    const sc = scrollY / PX;
    val.fill(0); col.fill(0); YBUF.fill(H);
    {
      const F = Math.max(W, H) * .6, hz = H * .58 + (mAmt > .01 ? (mys / innerHeight - .5) * mAmt * H * .04 : 0);
      const ch = 28, HS = 16, zf = 270, G = 5, amp = .5 - .04 * dark;
      const camY = t * .9 + sc * .14, camX = t * .2 + ptrX * 14;
      const z0 = ch * F / (H - hz) * .8;
      for (let k = Math.ceil((camY + z0) / G); ; k++) {
        const z = k * G - camY;
        if (z > zf) break;
        const fog = 1 - sstep(zf * .22, zf, z), wy = k * G;
        const yi = Math.floor(wy), ay = wy - yi, r0 = (yi & MAPM) * MAPN, r1 = ((yi + 1) & MAPM) * MAPN;
        let py = 0;
        for (let x = 0; x < W; x++) {
          const wx = camX + (x - W / 2) / F * z, xi = Math.floor(wx), ax = wx - xi;
          const c0 = xi & MAPM, c1 = (xi + 1) & MAPM;
          const hh = (HMAP[r0 + c0] * (1 - ax) + HMAP[r0 + c1] * ax) * (1 - ay) + (HMAP[r1 + c0] * (1 - ax) + HMAP[r1 + c1] * ax) * ay;
          const sh = (SMAP[r0 + c0] * (1 - ax) + SMAP[r0 + c1] * ax) * (1 - ay) + (SMAP[r1 + c0] * (1 - ax) + SMAP[r1 + c1] * ax) * ay;
          const sy = (ch - hh * HS) * F / z + hz;
          ROWY[x] = sy;
          if (x > 0) {
            /* join this column to the last one so each ridge reads as an unbroken line */
            const v = amp * fog * (.45 + .75 * sh);
            let ya = Math.floor(Math.min(py, sy)), yb = Math.floor(Math.max(py, sy));
            if (yb >= YBUF[x]) yb = YBUF[x] - 1;
            if (ya < 0) ya = 0;
            for (let y = ya, i = ya * W + x; y <= yb; y++, i += W) if (v > val[i]) val[i] = v;
          }
          py = sy;
        }
        /* nearer ridges hide the parts of farther ones that sit behind them */
        for (let x = 0; x < W; x++) { const y = Math.floor(ROWY[x]); if (y < YBUF[x]) YBUF[x] = y < 0 ? 0 : y; }
      }
      /* the sun and the moon ride one arc across the sky: the sun sets behind the hills on the right
         while the moon climbs from the left, and the other way round when the theme flips back */
      if (!reduce && rot !== rotTo) {
        const e = clamp((now - rotT0) / 2600, 0, 1), ee = e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
        rot = e >= 1 ? rotTo : rotFrom + (rotTo - rotFrom) * ee;
        dirty = true;
      } else if (reduce) rot = rotTo;
      /* the resting spot sits high on the right, clear of the hero figure, and the setting point is near the right edge */
      const P0x = W * .8, P0y = H * .15, XH = W * .94;
      const aCy = hz + H * .32, aRy = aCy - H * .1;
      const s0 = clamp((P0y - aCy) / aRy, -.99, .99), c0 = Math.sqrt(1 - s0 * s0);
      const shz = clamp((hz - aCy) / aRy, -.99, .99), chz = Math.sqrt(1 - shz * shz);
      const aRx = (XH - P0x) / Math.max(.05, chz - c0), aCx = P0x - aRx * c0, th0 = Math.atan2(s0, c0);
      /* reading down the page turns the sky a little, so the sun or moon sinks gently toward the hills */
      const prog = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1);
      const sp = .3 * prog, par = ptrX * 4;
      const RS = clamp(Math.min(W, H) * .055, 6, 12);
      sunX = aCx + aRx * Math.cos(th0 + rot + sp) + par; sunY = aCy + aRy * Math.sin(th0 + rot + sp);
      moonX = aCx + aRx * Math.cos(th0 + Math.PI + rot + sp) + par; moonY = aCy + aRy * Math.sin(th0 + Math.PI + rot + sp);
      sunR = RS; moonR = RS * .9;
      {
        const B = Math.ceil(RS * 1.9), xa = Math.max(0, Math.floor(sunX - B)), xb = Math.min(W, Math.ceil(sunX + B));
        const ya = Math.max(0, Math.floor(sunY - B)), yb = Math.min(H, Math.ceil(sunY + B));
        const glow = .9 + .1 * Math.sin(t * .7);
        for (let y = ya; y < yb; y++) for (let x = xa, i = y * W + xa; x < xb; x++, i++) {
          if (y >= YBUF[x]) continue;
          const ux = (x + .5 - sunX) / RS, uy = (y + .5 - sunY) / RS, d = Math.sqrt(ux * ux + uy * uy);
          if (d < 1) {
            /* brighter at the centre and softer at the rim, with slow drifting granules */
            const mu = Math.sqrt(1 - d * d);
            val[i] = .5 + .44 * Math.pow(mu, .6) + .07 * (vnoise(ux * 4 + t * .12 + 3, uy * 4 - t * .09) - .5);
            col[i] = 6;
          } else if (d < 1.9) {
            const f = 1 - (d - 1) / .9, v = .32 * f * f * glow;
            if (v > val[i]) { val[i] = v; col[i] = 6; }
          }
        }
      }
      if (dark < .98) {
        /* a ceiling of clouds above the camera, seen in perspective: they come in from the horizon,
           grow as they near and pass overhead as the page scrolls, the daytime twin of the starfield */
        const ca = .27 * (1 - dark), HC = 34, cy0 = t * 2 + sc * .7, cx0 = camX * .8 - t * .9;
        for (let y = 0; y < hz - 1; y++) {
          const z = HC * F / (hz - y);
          if (z > 520) break;
          const fogc = 1 - sstep(170, 520, z), wy = cy0 + z, sxk = z / F;
          for (let x = 0, i = y * W; x < W; x++, i++) {
            if (y >= YBUF[x]) continue;
            const wx = cx0 + (x - W / 2) * sxk;
            const n1 = vnoise(wx * .03, wy * .03);
            const n = n1 * .68 + vnoise(wx * .085 + 5, wy * .085) * .32;
            const d = sstep(.5, .8, n);
            if (d <= 0) continue;
            /* the side of each cloud that faces the viewer sits in shade, which reads as more dots */
            const shade = clamp((vnoise(wx * .03, (wy + 3) * .03) - n1) * 7, 0, .75);
            const v = ca * fogc * (.35 + .65 * d) * (.55 + shade);
            /* a cloud passing in front of the sun dims it */
            if (col[i] === 6) { val[i] *= 1 - .6 * d; if (v > val[i]) { val[i] = v; col[i] = 0; } }
            else if (v > val[i]) val[i] = v;
          }
        }
      }
    }
    if (dark > .02) {
      /* stars stream toward the viewer as the page scrolls, and leave short trails when it moves fast */
      const S3 = Math.max(W, H) * .62, vx = W / 2 - ptrX * W * .1, vy = H * .4;
      const camZ = (reduce ? 0 : t * .006) + sc * .0014, vz = reduce ? 0 : clamp((sc - lastSc) * .0014, -.07, .07);
      for (let k = 0; k < STAR3.length; k++) {
        const q = STAR3[k];
        let z = q[2] - camZ; z -= Math.floor(z);
        const zz = .05 + z * .95;
        const x = Math.round(vx + q[0] * S3 / (zz * 2.2)), y = Math.round(vy + q[1] * S3 / (zz * 2.2));
        if (x < 0 || x >= W || y < 0 || y >= YBUF[x]) continue;
        const b = (.45 + .55 * (.5 + .5 * Math.sin(t * 1.4 + q[3]))) * clamp(1.25 - zz, .3, 1) * dark;
        const i = y * W + x;
        if (b > val[i]) { val[i] = b; col[i] = 1; }
        const zp = z + vz;
        if (Math.abs(vz) > .0004 && zp > 0 && zp < 1) {
          const zq = .05 + zp * .95;
          const px = vx + q[0] * S3 / (zq * 2.2), py = vy + q[1] * S3 / (zq * 2.2);
          let dx = px - x, dy = py - y;
          const len = Math.hypot(dx, dy), n = Math.min(40, Math.ceil(len));
          if (n > 1) {
            dx /= len; dy /= len;
            for (let j = 1; j < n; j++) {
              const sx = Math.round(x + dx * j), sy = Math.round(y + dy * j);
              if (sx < 0 || sx >= W || sy < 0 || sy >= YBUF[sx]) break;
              const g = b * (1 - j / n) * .85, ii = sy * W + sx;
              if (g > val[ii]) { val[ii] = g; col[ii] = 1; }
            }
          }
        } else if (zz < .32 && b > .6) {
          const g = b * .42;
          if (x > 0 && g > val[i - 1]) { val[i - 1] = g; col[i - 1] = 1; }
          if (x < W - 1 && g > val[i + 1]) { val[i + 1] = g; col[i + 1] = 1; }
          if (y > 0 && g > val[i - W]) { val[i - W] = g; col[i - W] = 1; }
          if (y < H - 1 && g > val[i + W]) { val[i + W] = g; col[i + W] = 1; }
        }
      }
    }
    {
      /* the moon is a sphere lit from the upper left, so its edge fades smoothly into shadow, and its seas turn slowly */
      const RM = moonR, B = Math.ceil(RM * 1.45), xa = Math.max(0, Math.floor(moonX - B)), xb = Math.min(W, Math.ceil(moonX + B));
      const ya = Math.max(0, Math.floor(moonY - B)), yb = Math.min(H, Math.ceil(moonY + B));
      const ML = Math.hypot(-.62, -.28, .5), MLX = -.62 / ML, MLY = -.28 / ML, MLZ = .5 / ML;
      for (let y = ya; y < yb; y++) for (let x = xa, i = y * W + xa; x < xb; x++, i++) {
        if (y >= YBUF[x]) continue;
        const ux = (x + .5 - moonX) / RM, uy = (y + .5 - moonY) / RM, d = Math.sqrt(ux * ux + uy * uy);
        if (d < 1) {
          const mu = Math.sqrt(1 - d * d), lam = Math.max(0, ux * MLX + uy * MLY + mu * MLZ);
          const al = 1 - .32 * sstep(.52, .7, vnoise((Math.atan2(ux, mu) + t * .025) * 1.9 + 7, uy * 2.4 + 2));
          val[i] = .07 + .88 * Math.pow(lam, .8) * al; col[i] = 8;
        } else if (d < 1.45) {
          const f = 1 - (d - 1) / .45, v = .2 * f * f;
          if (v > val[i]) { val[i] = v; col[i] = 8; }
        }
      }
    }
    lastSc = sc;

    /* keep the field quiet behind running text */
    for (const el of copies) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || r.width < 1) continue;
      const pad = 10 / PX;
      const xa = Math.max(0, Math.floor(r.left / PX - pad)), xb = Math.min(W, Math.ceil(r.right / PX + pad));
      const ya = Math.max(0, Math.floor(r.top / PX - pad)), yb = Math.min(H, Math.ceil(r.bottom / PX + pad));
      for (let y = ya; y < yb; y++) for (let x = xa, i = y * W + xa; x < xb; x++, i++) val[i] = col[i] === 1 ? 0 : val[i] * .3;
    }

    /* figures and previews */
    for (const s of slots) {
      if (s.next) { s.sw -= reduce ? 1 : .07; if (s.sw <= 0) { s.sw = 0; s.fig = s.next; s.next = null; } }
      else if (s.sw < 1) s.sw = Math.min(1, s.sw + (reduce ? 1 : .045));
      const r = s.el.getBoundingClientRect();
      const P = s.pv;
      if (r.bottom < 0 || r.top > vh || r.width < 4 || r.height < 4 || (!P && !FIGS[s.fig])) { if (P && P.rev > 0) { P.rev = 0; P.L = -1; P.crisp.style.visibility = 'hidden'; } continue; }
      const cyy = (r.top + r.bottom) / 2, cxx = (r.left + r.right) / 2;
      let res = sstep(0, 1, 1.15 - Math.abs(cyy - vh / 2) / (vh * .62));
      if (s.hero) res *= load;
      res *= s.sw;

      /* camera pose: turned toward the text, tilted by scroll, nudged by the pointer */
      const side = cxx > innerWidth * .56 ? 1 : (cxx < innerWidth * .44 ? -1 : 0);
      const off = clamp((cyy - vh / 2) / vh, -1, 1);
      let ty = -side * (P ? .42 : .3), tp = P ? .28 + off * .36 : .5 + off * .42;
      if (!reduce) { ty += .07 * Math.sin(t * .21 + s.k); tp += .035 * Math.sin(t * .29 + s.k * 1.3); }
      if (mAmt > .01) {
        const nf = clamp(1.7 - Math.hypot(mxs - cxx, mys - cyy) / Math.max(r.width, r.height), 0, 1);
        ty += clamp((mxs - cxx) / r.width, -1, 1) * .34 * mAmt * nf;
        tp += clamp((mys - cyy) / r.height, -1, 1) * .22 * mAmt * nf;
      }
      if (P) {
        P.touch = !canHover && res > .96 && Math.abs(cyy - vh / 2) < vh * .2;
        P.hover = P.hoverM || P.focus || P.touch;
        if (P.hover) { ty = 0; tp = 0; }
      }
      const pe = reduce ? 1 : (P && P.hover ? .15 : .065);
      s.yaw += (ty - s.yaw) * pe; s.pitch += (tp - s.pitch) * pe;
      const cY = Math.cos(s.yaw), sY = Math.sin(s.yaw), cP = Math.cos(s.pitch), sP = Math.sin(s.pitch);
      const r00 = cY, r01 = sY * sP, r02 = sY * cP, r11 = cP, r12 = -sP, r20 = -sY, r21 = cY * sP, r22 = cY * cP;
      const ox = r20 * D3, oy = r21 * D3, oz = r22 * D3;
      lT = Math.max(0, r02 * LIT[0] + r12 * LIT[1] + r22 * LIT[2]);
      const lx = r00 * LIT[0] + r20 * LIT[2], ly = r01 * LIT[0] + r11 * LIT[1] + r21 * LIT[2];
      lXP = Math.max(0, lx); lXN = Math.max(0, -lx); lYP = Math.max(0, ly); lYN = Math.max(0, -ly);

      const x0 = r.left / PX, y0 = r.top / PX, w = r.width / PX, h = r.height / PX, A = w / h;
      const ccx = x0 + w / 2, ccy = y0 + h / 2;
      const xa = Math.max(0, Math.floor(x0)), xb = Math.min(W, Math.ceil(x0 + w));
      const ya = Math.max(0, Math.floor(y0)), yb = Math.min(H, Math.ceil(y0 + h));

      let spw = 0, sph = 0, sT = .028, cfr = null, nfr = null, band = 1.15 / h;
      if (P) {
        /* the screen: a thin slab showing a 3:2 window that scrolls down the live page */
        const kf = .84;
        if (A >= AS) { sph = kf; spw = kf * AS; } else { spw = kf * A; sph = spw / AS; }
        const nx = (P.fi + 1) % P.frames.length;
        cfr = P.frames[P.fi]; nfr = P.frames[nx];
        if (!reduce && cfr.tex && res > .55) {
          const range = Math.max(0, cfr.ratio - WINH);
          const dur = range > .01 ? clamp(range / WINH * 3, 3.2, 9) : 0;
          if (P.mix > 0 || P.pt > 1.6 + dur + 1.4) {
            if (nfr.tex) {
              P.mix += dt / .9;
              if (P.mix >= .5 && !P.swapped) { P.swapped = true; showFrame(P, nx); }
              if (P.mix >= 1) { P.fi = nx; P.pt = 0; P.mix = 0; P.swapped = false; cfr = nfr; nfr = P.frames[(nx + 1) % P.frames.length]; }
            }
          } else P.pt += dt * (P.hover ? .6 : 1);
          const e = dur ? clamp((P.pt - 1.6) / dur, 0, 1) : 0;
          P.sc = P.mix > 0 ? range : range * e * e * e * (e * (e * 6 - 15) + 10);
          if (P.mix === 0) P.sc = Math.max(0, Math.min(range, P.sc));
          dirty = true;
        }
        /* keep the clickable, crisp layer on the face of the screen as it looks head on */
        const mag = D3 / (D3 - sT), bw = spw * mag * r.height, bh = sph * mag * r.height;
        const box = Math.round(r.width / 2 - bw / 2) + ',' + Math.round(r.height / 2 - bh / 2) + ',' + Math.round(bw) + ',' + Math.round(bh);
        if (box !== P.box) {
          P.box = box;
          const b = box.split(',');
          Object.assign(P.link.style, { left: b[0] + 'px', top: b[1] + 'px', width: b[2] + 'px', height: b[3] + 'px' });
          Object.assign(P.cap.style, { left: b[0] + 'px', top: Math.max(+b[1] + +b[3] + 12, Math.round(r.height) - 22) + 'px', width: b[2] + 'px' });
        }
        const flat = Math.abs(s.yaw) + Math.abs(s.pitch) < .03;
        const ready = P.imgs[P.swapped ? (P.fi + 1) % P.frames.length : P.fi].complete;
        const want = P.hover && flat && ready && P.crispOn ? 1 : 0;
        P.rev = reduce ? want : clamp(P.rev + (want ? dt / .42 : -dt / .3), 0, 1);
        const L = Math.round(P.rev * 64);
        if (L !== P.L) {
          P.L = L;
          const st = P.crisp.style;
          st.visibility = L > 0 ? 'visible' : 'hidden';
          const m = L >= 64 || L <= 0 ? 'none' : 'url(' + MASKS[L] + ')';
          st.webkitMaskImage = m; st.maskImage = m;
          st.webkitMaskSize = st.maskSize = (8 * PX) + 'px ' + (8 * PX) + 'px';
        }
        if (P.rev > 0) {
          const k = P.swapped ? (P.fi + 1) % P.frames.length : P.fi;
          P.imgs.forEach((im, i) => {
            const on = i === k;
            if (im.classList.contains('on') !== on) im.classList.toggle('on', on);
            if (on) im.style.transform = 'translate3d(0,' + (-(P.swapped ? 0 : P.sc) * bw).toFixed(1) + 'px,0)';
          });
          if (!reduce) dirty = true;
        }
        if (P.hover && !reduce) dirty = true;
      } else {
        const vox = coarse ? 2.3 : 1.7;
        const Ae = Math.min(A, 1.75);
        const gx = Math.max(20, Math.round(h * Ae / vox)), gy = Math.max(14, Math.round(h / vox));
        const f = FIGS[s.fig](t, Ae, .5 / gx, .5 / gy);
        buildRelief(s, f, gx, gy, Ae, .84, (DEPTH[s.fig] || .15) * .84, .2 + .8 * res, coarse ? 2 : 4);
      }

      if (P && P.rev >= .999) continue;
      const sw = P ? spw / 2 : 0, shh = P ? sph / 2 : 0;
      for (let y = ya; y < yb; y++) {
        const sy = (y + .5 - ccy) / h;
        const bX = -D3 * r20, bY = sy * r11 - D3 * r21, bZ = sy * r12 - D3 * r22;
        for (let x = xa; x < xb; x++) {
          const sx = (x + .5 - ccx) / h;
          const dx = sx * r00 + bX, dy = sx * r01 + bY, dz = sx * r02 + bZ;
          let rr = res;
          if (!P) {
            const ddx = x - pmx, ddy = y - pmy, d2 = ddx * ddx + ddy * ddy;
            if (d2 < PR2) { const m = 1 - d2 / PR2; rr *= 1 - m * m * mAmt; }
          }
          let out = 0, ci = s.ci, hit = false;
          if (res > .01) {
            if (P) {
              /* ray against the screen slab */
              let t0 = -1e9, t1 = 1e9, ax = 2, ta, tb, q;
              if (dx > 1e-9 || dx < -1e-9) { ta = (-sw - ox) / dx; tb = (sw - ox) / dx; if (ta > tb) { q = ta; ta = tb; tb = q; } if (ta > t0) { t0 = ta; ax = 0; } if (tb < t1) t1 = tb; }
              if (dy > 1e-9 || dy < -1e-9) { ta = (-shh - oy) / dy; tb = (shh - oy) / dy; if (ta > tb) { q = ta; ta = tb; tb = q; } if (ta > t0) { t0 = ta; ax = 1; } if (tb < t1) t1 = tb; }
              if (dz > 1e-9 || dz < -1e-9) { ta = -oz / dz; tb = (sT - oz) / dz; if (ta > tb) { q = ta; ta = tb; tb = q; } if (ta > t0) { t0 = ta; ax = 2; } if (tb < t1) t1 = tb; }
              if (t0 < t1 && t1 > 0) {
                hit = true;
                if (ax === 2) {
                  const hx = ox + dx * t0 + sw, hy = oy + dy * t0 + shh;
                  if (hx < band || hy < band || spw - hx < band || sph - hy < band) out = .92;
                  else {
                    const fu = hx / spw, fv = hy / sph;
                    let ink;
                    if (P.mix > 0 && hash(x * 3 + 17, y * 5 + 3) < P.mix) ink = inkAt(nfr, fu, fv, 0);
                    else ink = inkAt(cfr, fu, fv, P.sc);
                    out = .05 + .95 * ink;
                  }
                } else {
                  const lam = ax === 0 ? (dx > 0 ? lXN : lXP) : (dy > 0 ? lYN : lYP);
                  out = .85 * (.14 + .7 * lam);
                }
                out *= rr;
              }
            } else {
              const o = castRelief(ox, oy, oz, dx, dy, dz);
              if (o > 0) { hit = true; out = o * rr; }
            }
          }
          if (!hit) continue;
          if (rr < .99 && !P) {
            const nz = (1 - rr) * hash(x + flick * 131, y - flick * 71) * .3;
            if (nz > out) out = nz;
          }
          const i = y * W + x;
          val[i] = out; col[i] = ci;
        }
      }
    }

    /* threshold against the Bayer matrix */
    for (let y = 0, i = 0; y < H; y++) {
      const ro = (y & 7) << 3;
      for (let x = 0; x < W; x++, i++) buf[i] = val[i] > THR[ro | (x & 7)] ? pal[col[i]] : 0;
    }
    ctx.putImageData(img, 0, 0);

    /* headline shapes: square at the bottom of the screen, triangle at the top */
    for (const m of morphs) {
      const r = m.el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      let target;
      if (m.pointer) {
        const px = mAmt > .05 ? Math.min(1, Math.max(0, mxs / innerWidth)) : .5 + .5 * Math.sin(t * .5);
        target = 25 + 25 * px;
      } else {
        target = 25 + 25 * Math.min(1, Math.max(0, 1 - ((r.top + r.bottom) / 2) / vh));
      }
      m.v += (target - m.v) * (reduce ? 1 : .12);
      m.el.style.fontVariationSettings = '"ELSH" ' + m.v.toFixed(2);
    }

    /* scroll readout and current nav item */
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    readout.textContent = 'signal ' + String(Math.round(p * 100)).padStart(3, '0') + '%';
    let active = null;
    for (const a of navLinks) {
      const el = document.querySelector(a.getAttribute('href'));
      if (el && el.getBoundingClientRect().top < vh * .5) active = a;
    }
    for (const a of navLinks) a.setAttribute('aria-current', a === active ? 'true' : 'false');

    /* fall back to coarser voxels on slow devices, and come back when there is room */
    cost += ((performance.now() - work0) - cost) * .05;
    if (!coarse && cost > 20) coarse = true;
    else if (coarse && cost < 7) coarse = false;
  }

  /* ---------- stat cells ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('i.on').forEach((b, i) => b.animate(
        [{ opacity: .12, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 420, delay: i * 38, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' }));
      io.unobserve(e.target);
    }), { threshold: .6 });
    document.querySelectorAll('.cells').forEach(c => io.observe(c));
  }

  /* ---------- work threads ---------- */
  const wslot = slots.find(s => s.el.classList.contains('wslot'));
  const threadEls = [...document.querySelectorAll('.thread')];
  threadEls.forEach(li => li.querySelector('button').addEventListener('click', () => {
    if (li.classList.contains('open')) return;
    threadEls.forEach(o => { const on = o === li; o.classList.toggle('open', on); o.querySelector('button').setAttribute('aria-expanded', on); });
    if (wslot && wslot.fig !== li.dataset.fig) wslot.next = li.dataset.fig;
    dirty = true;
  }));
  if (reduce) document.querySelector('.threads').addEventListener('transitionend', () => { dirty = true; });

  readColors();
  resize();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { dirty = true; });
  requestAnimationFrame(frame);
})();
