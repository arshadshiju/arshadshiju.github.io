import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import { ROLES, DOCS, SUGGEST, SYN, OVERVIEW, TAXO, EXAMPLES, HAB } from './data.js';

const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const probe = document.createElement('i'); probe.style.display = 'none'; document.body.append(probe);
const css = n => { probe.style.color = `var(${n})`; return getComputedStyle(probe).color; };   // resolves light-dark()
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ym = s => { const [y, m] = s.split('-'); return `${MON[m - 1]} ${y}`; };
function hiDPI(c) {
  const r = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
  const g = c.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); return [g, w, h];
}
function whenSeen(el, fn, once = true) {
  const io = new IntersectionObserver(es => es.forEach(e => { fn(e.isIntersecting); if (e.isIntersecting && once) io.disconnect(); }), { threshold: 0.25 });
  io.observe(el); return io;
}

/* ---------- experience as a training curve ---------- */
function curve() {
  const sec = $('#work'), svg = $('#loss'), card = $('#ck');
  const roles = ROLES.slice().sort((a, b) => a.start.localeCompare(b.start)), n = roles.length;
  const loss = roles.map((_, k) => 0.1 + 0.82 * Math.exp(-k / 3.6) + 0.04 * Math.sin(k * 2.1) * Math.exp(-k / 9));
  let p = calm.matches ? 1 : 0, pick = null, sel = n - 1;
  function show(k) {
    sel = k; const r = roles[k];
    card.innerHTML = `<p class="ck-step">Checkpoint ${k + 1} of ${n} · ${esc(ym(r.start))} – ${r.end ? esc(ym(r.end)) : 'Present'}</p>
      <h3>${esc(r.role)}</h3><p class="ck-org">@ ${esc(r.org)}</p><ul>${r.pts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    svg.querySelectorAll('.pt').forEach((c, i) => c.classList.toggle('on', i === k));
  }
  function draw() {
    const w = svg.clientWidth, h = svg.clientHeight, m = { l: 36, r: 16, t: 14, b: 30 };
    const X = k => m.l + k / (n - 1) * (w - m.l - m.r), Y = v => m.t + (1 - v / 1) * (h - m.t - m.b);
    const P = loss.map((v, k) => [X(k), Y(v)]);
    let d = `M${P[0]}`;
    for (let i = 0; i < n - 1; i++) {                        // Catmull-Rom through the checkpoints
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c;
      d += `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`;
    }
    let years = '', last = '';
    roles.forEach((r, k) => { const y = r.start.slice(0, 4); if (y !== last) { years += `<text x="${X(k)}" y="${h - 8}" class="ax">${y}</text>`; last = y; } });
    svg.innerHTML = `<defs><clipPath id="rev"><rect id="revr" x="0" y="0" height="${h}" width="0"/></clipPath></defs>
      <line x1="${m.l}" x2="${w - m.r}" y1="${h - m.b}" y2="${h - m.b}" class="axl"/>
      <text x="4" y="${m.t + 8}" class="ax">loss</text>${years}
      <path d="${d}" class="ghost"/><g clip-path="url(#rev)"><path d="${d}" class="line"/>
      ${P.map((q, k) => `<circle class="pt" cx="${q[0]}" cy="${q[1]}" r="6" tabindex="0" role="button" aria-label="${esc(roles[k].role + ', ' + roles[k].org)}" data-k="${k}"/>`).join('')}</g>`;
    reveal();
  }
  function reveal() {
    const r = $('#revr'); if (!r) return;
    const w = svg.clientWidth, x = 36 + p * (w - 52);
    r.setAttribute('width', x + 10);
    if (pick == null) { const k = Math.round(p * (n - 1)); if (k !== sel || !card.innerHTML) show(k); }
    svg.querySelectorAll('.pt').forEach((c, k) => { c.style.pointerEvents = k <= p * (n - 1) + 0.01 ? 'auto' : 'none'; });
  }
  svg.addEventListener('click', e => { const k = e.target.dataset?.k; if (k != null) { pick = +k; show(+k); } });
  svg.addEventListener('keydown', e => { const k = e.target.dataset?.k; if (k != null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick = +k; show(+k); } });
  svg.addEventListener('pointerover', e => { const k = e.target.dataset?.k; if (k != null && e.pointerType === 'mouse') show(+k); });
  svg.addEventListener('pointerleave', () => { if (pick != null) show(pick); });
  let q = 0;
  addEventListener('scroll', () => {
    if (calm.matches || q) return;
    q = requestAnimationFrame(() => {
      q = 0; const r = sec.getBoundingClientRect(), run = r.height - innerHeight * 0.85;
      const np = clamp((-r.top + innerHeight * 0.15) / Math.max(run, 1), 0, 1);
      if (np !== p) { p = np; reveal(); }
    });
  }, { passive: true });
  new ResizeObserver(draw).observe(svg);
  show(n - 1);
}

/* ---------- housing-law taxonomy ---------- */
function taxonomy() {
  const cv = $('#taxo'), feed = $('#feed'), count = $('#lawcount');
  const bins = []; TAXO.forEach((t, a) => t.subs.forEach((s, b) => bins.push({ a, b, w: t.w[b] })));
  bins.push({ a: 3, b: 0, w: 2 });                         // garbled data
  const N = 560, total = bins.reduce((s, b) => s + b.w, 0);
  const dots = []; let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) { let r = R() * total, k = 0; while ((r -= bins[k].w) > 0) k++; dots.push({ k, t0: i * 0.011 + R() * 0.2, ex: -1 }); }
  EXAMPLES.forEach(([, a, b], j) => { const i = 40 + j * 36, k = bins.findIndex(x => x.a === a && x.b === b); dots[i].k = k; dots[i].ex = j; });
  const END = Math.max(...dots.map(d => d.t0)) + 0.9;
  function layout(w, h) {
    const top = 70, gap = 18, cols = bins.length, unit = (w - 24 - gap * 3) / cols;
    let x = 12; const L = bins.map((b, i) => { if (i && bins[i - 1].a !== b.a) x += gap; const o = { x, w: unit - 3 }; x += unit; return o; });
    return { top, L, base: h - 46, cell: 4.2 };
  }
  // draw the sort at time t; scroll position decides t, so scrolling up runs it backwards
  function draw(t) {
    const [g, w, h] = hiDPI(cv), Y = layout(w, h), ink = css('--ink'), soft = css('--soft'), acc = css('--acc'), line = css('--line');
    g.clearRect(0, 0, w, h);
    const fill = bins.map(() => 0), perRow = Math.max(1, Math.floor(Y.L[0].w / Y.cell));
    g.fillStyle = soft; g.font = '500 13px Inter, system-ui, sans-serif'; g.textAlign = 'center';
    g.fillText('local laws', w / 2, 16);
    let landed = 0, cur = -1;
    for (const d of dots) {
      const u = clamp((t - d.t0) / 0.9, 0, 1);
      if (u <= 0) continue;
      const L = Y.L[d.k], slot = fill[d.k]++;
      const tx = L.x + (slot % perRow) * Y.cell + 1, ty = Y.base - Math.floor(slot / perRow) * Y.cell - Y.cell;
      const sx = w / 2 + ((d.t0 * 977) % 1 - 0.5) * 60, sy = 26;
      const e = 1 - (1 - u) ** 3, x = sx + (tx - sx) * e, y = sy + (ty - sy) * e - Math.sin(u * Math.PI) * 18;
      g.fillStyle = d.ex >= 0 ? acc : bins[d.k].a === 3 ? line : bins[d.k].a === 0 ? ink : soft;
      g.globalAlpha = bins[d.k].a === 0 || d.ex >= 0 ? 1 : 0.75;
      const sz = d.ex >= 0 ? 6 : 3.2; g.fillRect(x - (sz - 3.2) / 2, y - (sz - 3.2) / 2, sz, sz);
      if (u >= 1) landed++;
      if (d.ex >= 0) cur = d.ex;                             // the latest example to have set off
    }
    g.globalAlpha = 1;
    g.textAlign = 'left'; g.fillStyle = ink; g.font = '700 13px Inter, system-ui, sans-serif';
    [0, 1, 2, 3].forEach(a => { const i = bins.findIndex(b => b.a === a), L = Y.L[i]; g.fillText(a === 3 ? 'Garbled' : TAXO[a].name, L.x, Y.base + 20); });
    g.strokeStyle = line; g.beginPath(); g.moveTo(8, Y.base + 0.5); g.lineTo(w - 8, Y.base + 0.5); g.stroke();
    g.fillStyle = soft; g.font = '500 12px Inter, system-ui, sans-serif';
    g.fillText(`${bins.length - 1} sub-categories, one column each`, Y.L[0].x, Y.base + 38);
    count.textContent = Math.round(2.7e6 * landed / N).toLocaleString('en-US');
    if (cur >= 0) { const [hd, a, b] = EXAMPLES[cur]; feed.innerHTML = `<span>${esc(hd)}</span> → <b>${esc(a === 3 ? 'Garbled Data' : TAXO[a].name + ' · ' + TAXO[a].subs[b])}</b>`; }
    else feed.textContent = 'Scroll to sort the laws.';
  }
  let q = 0, last = -1;
  const progress = () => {                                    // 0 when the canvas enters low on screen, 1 when it nears the top
    if (calm.matches) return 1;
    const r = cv.getBoundingClientRect(), vh = innerHeight;
    return clamp((vh * 0.9 - r.top) / (vh * 0.75), 0, 1);
  };
  // the κ gauge swings with the same scroll: its needle sweeps up to 0.93 as the laws land, and back down when you scroll up
  const gv = $('#gv'), needle = $('#needle'), kap = $('#kap');
  function gauge(p) {
    const e = 1 - (1 - Math.min(1, p / 0.7)) ** 3, k = 0.93 * e;
    gv.style.strokeDashoffset = 100 - k * 100;
    needle.setAttribute('transform', `rotate(${-90 + 180 * k} 75 78)`);
    kap.textContent = `κ ${k.toFixed(2)}`;
  }
  const update = force => { q = 0; const p = progress(), t = p * END; gauge(p); if (force || Math.abs(t - last) > 0.001) { last = t; draw(t); } };
  addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => update()); }, { passive: true });
  new ResizeObserver(() => update(true)).observe(cv);
  update(true);
}

/* ---------- Romainder globe ---------- */
function globe() {
  const cv = $('#globe'), land = feature(WORLD, WORLD.objects.countries).features;
  const PLACES = [['Singapore', 103.82, 1.35], ['United States', -98, 39, 'United States of America'], ['Vietnam', 106, 16], ['Fiji', 178, -17.8],
    ['Nigeria', 8.7, 9.1], ['India', 78.9, 22], ['Pakistan', 69.3, 30.4], ['Ethiopia', 40.5, 9.1]];
  const lit = new Set(PLACES.map(p => p[3] || p[0]));
  const proj = geoOrthographic().clipAngle(90).precision(0.4), grat = geoGraticule10();
  let rot = [-80, -12], vis = false, raf = 0, last = 0, drag = null, tween = null;
  function draw() {
    const [g, w, h] = hiDPI(cv), s = Math.min(w, h);
    proj.translate([w / 2, h / 2]).scale(s / 2 - 6).rotate(rot);
    const path = geoPath(proj, g), ink = css('--ink'), soft = css('--soft'), acc = css('--acc'), card = css('--card'), line = css('--line'), bg = css('--bg');
    g.clearRect(0, 0, w, h);
    g.beginPath(); path({ type: 'Sphere' }); g.fillStyle = card; g.fill(); g.strokeStyle = line; g.lineWidth = 1; g.stroke();
    g.beginPath(); path(grat); g.strokeStyle = line; g.stroke();
    g.beginPath(); land.forEach(f => { if (!lit.has(f.properties.name)) path(f); }); g.fillStyle = soft; g.globalAlpha = 0.45; g.fill(); g.globalAlpha = 1;
    g.beginPath(); land.forEach(f => { if (lit.has(f.properties.name)) path(f); }); g.fillStyle = acc; g.fill();
    const c = proj.invert([w / 2, h / 2]);
    g.font = '600 13px Inter, system-ui, sans-serif'; g.textBaseline = 'middle';
    for (const [name, lo, la] of PLACES) {
      if (geoDistance([lo, la], c) > 1.45) continue;
      const [x, y] = proj([lo, la]);
      g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fillStyle = acc; g.fill(); g.lineWidth = 2; g.strokeStyle = bg; g.stroke();
      g.lineWidth = 4; g.strokeStyle = bg; g.strokeText(name, x + 9, y); g.fillStyle = ink; g.fillText(name, x + 9, y);
    }
  }
  function frame(now) {
    raf = 0; const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (tween) { tween.u = Math.min(1, tween.u + dt / 1.1); const e = 0.5 - Math.cos(tween.u * Math.PI) / 2, q = tween.f(e); rot = [-q[0], -q[1]]; if (tween.u >= 1) tween = null; }
    else if (!drag && !calm.matches) rot[0] += dt * 9;
    draw();
    if (vis && (tween || (!drag && !calm.matches))) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
  whenSeen(cv, v => { vis = v; if (v) kick(); }, false);
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, r: rot.slice() }; tween = null; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; rot = [drag.r[0] + (e.clientX - drag.x) * 0.4, clamp(drag.r[1] - (e.clientY - drag.y) * 0.4, -70, 70)]; draw(); });
  const up = () => { drag = null; kick(); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  $('#places').innerHTML = PLACES.map(([n], i) => `<button type="button" data-i="${i}">${esc(n)}</button>`).join('');
  $('#places').addEventListener('click', e => {
    const i = e.target.dataset?.i; if (i == null) return;
    const [, lo, la] = PLACES[i];
    tween = { u: 0, f: geoInterpolate([-rot[0], -rot[1]], [lo, la]) }; kick();
  });
  new ResizeObserver(draw).observe(cv);
  // produce counter at the stated rate of 3 tonnes a week
  const t0 = performance.now(), out = $('#kg');
  setInterval(() => { if (vis) out.textContent = ((performance.now() - t0) / 1000 * 3000 / 604800).toFixed(2); }, 200);
}

/* ---------- Ask about Arshad: BM25 over resume passages ---------- */
function ask() {
  const STOP = new Set('a an the and or of to in on for with at by from is are was were be been do did does you your yours i me my have has had what which who how about tell any some there this that it its as can into than then them they he his him arshad shiju'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(ings?|ed|es|s)$/, '') : w;
  const tok = s => s.toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9κ.$+]+/).map(w => w.replace(/^\.+|\.+$/g, '')).filter(w => w && !STOP.has(w)).map(stem);
  const docs = DOCS.map(([title, src, text]) => ({ title, src, text, t: tok(title + ' ' + text) }));
  const avg = docs.reduce((s, d) => s + d.t.length, 0) / docs.length, df = {};
  docs.forEach(d => new Set(d.t).forEach(w => { df[w] = (df[w] || 0) + 1; }));
  function search(q) {
    const raw = q.toLowerCase().match(/[a-z]+/g) || [];
    const terms = tok(q).concat(...raw.map(w => tok((SYN[w] || []).join(' '))));
    return docs.map(d => {
      let s = 0;
      for (const w of new Set(terms)) {
        // exact matches count fully; a shared stem (e.g. "found" / "founder", typos past 4 letters) counts a little
        let f = d.t.filter(x => x === w).length;
        if (!f && w.length >= 4 && df[w] == null) f = 0.3 * d.t.filter(x => x.length >= 4 && (x.startsWith(w) || w.startsWith(x) || x.slice(0, 4) === w.slice(0, 4) && Math.abs(x.length - w.length) <= 1)).length;
        if (!f || df[w] == null && f < 0.5) continue;
        const idf = Math.log(1 + (docs.length - (df[w] ?? 2) + 0.5) / ((df[w] ?? 2) + 0.5));
        s += idf * f * 2.2 / (f + 1.2 * (0.25 + 0.75 * d.t.length / avg));
      }
      return { d, s };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);
  }
  const form = $('#askf'), input = $('#q'), out = $('#ans');
  function run(q) {
    const general = /\b(hi|hello|hey|who are you|who is|about (you|yourself|him|arshad)|yourself|what do you do|what should i|why (should|would)|hire|summary|overview|background|introduce)\b/i.test(q);
    const hits = search(q);
    if (general || !hits.length || hits[0].s < 1.2) {
      out.innerHTML = `<div class="answer">${general ? '' : '<p class="miss" style="margin:0 0 10px">No exact match, so here’s the short version:</p>'}<p>${esc(OVERVIEW)}</p></div>
        <p class="small">Try asking about ML research, Romainder, redistricting, skills or how to get in touch.</p>`;
      return;
    }
    const top = hits.filter(h => h.s > hits[0].s * 0.45);
    out.innerHTML = `<div class="answer">${top.map((h, i) => `<p>${esc(h.d.text)} <sup>[${i + 1}]</sup></p>`).join('')}</div>
      <ol class="srcs">${hits.map(h => `<li><b>${esc(h.d.title)}</b> · ${esc(h.d.src)}<span class="bar"><i style="width:${Math.round(h.s / hits[0].s * 100)}%"></i></span></li>`).join('')}</ol>`;
  }
  $('#chips').innerHTML = SUGGEST.map(s => `<button type="button">${esc(s)}</button>`).join('');
  $('#chips').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { input.value = e.target.textContent; run(input.value); } });
  form.addEventListener('submit', e => { e.preventDefault(); if (input.value.trim()) run(input.value); });
  input.value = SUGGEST[0]; run(SUGGEST[0]);
}

/* ---------- Letterboxd take classifier (keyword model) ---------- */
function classify() {
  const LEX = {
    critique: 'cinematography cinematographer cinematic pacing paced screenplay script structure framing frame editing edit edited cut score soundtrack sound performance performances acting acted actor actress cast character characters arc themes theme tone tonal visual visuals shot shots direction directed director narrative storytelling dialogue lighting colour color palette production composition act runtime writing written subtext blocking restraint symbolism motif sequence camera lens texture world-building tension execution ambitious explores meditation subverts development nuanced layered craft mise-en-scène although however while though uneven overlong'.split(' '),
    hot: 'overrated underrated unpopular opinion mid best worst ever greatest nobody everyone actually objectively masterpiece trash garbage pretentious peak goat admit deserved robbed snub should never always overhyped flop carried ranking ranked controversial disagree imo honestly superior inferior cope wrong right obviously'.split(' '),
    react: 'omg wow crying cried sobbing sob screaming scream literally dead chills goosebumps obsessed ahh love loved adore heart shaking speechless insane stop help bro ugh yesss cant can’t breathe gasped jaw wonderful amazing beautiful gorgeous stunning incredible awesome fantastic perfect lovely enjoyed fun cute sweet sad tears smiled smiling laughed laughing hilarious lol lmao scary terrified wild crazy unreal fave favourite favorite rewatch rewatching vibes broke wrecked devastated destroyed absolutely'.split(' '),
  };
  const PH = [['hot take', 'hot', 2.5], ['unpopular opinion', 'hot', 3], ['fight me', 'hot', 2.5], ['better than', 'hot', 1.8], ['worse than', 'hot', 1.8], ['of all time', 'hot', 2], ['i said what i said', 'hot', 2.5],
    ['what a', 'react', 2], ['so good', 'react', 1.8], ['i can’t', 'react', 1.5], ['i can\'t', 'react', 1.5], ['oh my god', 'react', 2], ['that was', 'react', 0.8], ['i loved', 'react', 1.5],
    ['third act', 'critique', 1.5], ['second act', 'critique', 1.5], ['first act', 'critique', 1.5], ['the way it', 'critique', 1]];
  const ta = $('#take'), bars = $('#cls');
  const LAB = { critique: 'Critique', hot: 'Hot take', react: 'Reaction' };
  function run() {
    const s = ta.value, low = s.toLowerCase(), words = low.match(/[a-z’'-]+/g) || [];
    const sc = { critique: 0, hot: 0, react: 0 };
    words.forEach(w => { for (const k in LEX) if (LEX[k].includes(w)) sc[k] += 1; });
    PH.forEach(([p, k, v]) => { if (low.includes(p)) sc[k] += v; });
    sc.react += Math.min(3, (s.match(/!/g) || []).length * 0.7) + Math.min(3, (s.match(/\p{Extended_Pictographic}/gu) || []).length * 1.2);
    sc.react += Math.min(2, (s.match(/\b[A-Z]{3,}\b/g) || []).length * 0.8) + ((s.match(/\?\?/g) || []).length ? 0.8 : 0);
    if (words.length > 22) sc.critique += 1;
    if (sc.critique + sc.hot + sc.react === 0 && words.length) { if (words.length <= 10) sc.react += 0.6; else sc.critique += 0.6; }   // no cues: short = reaction, long = critique
    const e = Object.fromEntries(Object.entries(sc).map(([k, v]) => [k, Math.exp(v * 0.9)])), z = e.critique + e.hot + e.react;
    const best = Object.keys(e).sort((a, b) => e[b] - e[a])[0];
    bars.innerHTML = Object.keys(LAB).map(k => `<div class="row${k === best && s.trim() ? ' win' : ''}"><span>${LAB[k]}</span><span class="bar"><i style="width:${(e[k] / z * 100).toFixed(1)}%"></i></span><b>${Math.round(e[k] / z * 100)}%</b></div>`).join('');
  }
  const EX = ['Arrival’s non-linear editing quietly reframes every earlier scene, and Jóhannsson’s score does half the storytelling.',
    'Unpopular opinion: Interstellar is Nolan’s best film and the docking scene is the greatest of the decade.',
    'Manchester by the Sea absolutely broke me.'];
  $('#takes').innerHTML = ['Critique', 'Hot take', 'Reaction'].map((l, i) => `<button type="button" data-i="${i}">${l} example</button>`).join('');
  $('#takes').addEventListener('click', e => { const i = e.target.dataset?.i; if (i != null) { ta.value = EX[i]; run(); } });
  ta.addEventListener('input', run);
  ta.value = EX[0]; run();
}

/* ---------- Habitat KPI dashboard (one section, synthetic data) ---------- */
function dashboard() {
  const box = $('#hab');
  let q = 0;
  const fmt = (v, f) => f === 'm' ? `$${v.toFixed(1)}M` : f === 'k' ? `$${v}k` : f === 'p' ? `${v}%` : v.toLocaleString('en-US');
  const status = (a, t, dir) => {
    const r = dir > 0 ? a / t : t === 0 ? (a === 0 ? 1 : 1 / a) : t / a, p = Math.min(1, isFinite(r) ? r : 1);
    return [p, p >= 1 ? 'On target' : p >= 0.8 ? 'Needs attention' : 'Off target'];
  };
  function spark(v, dir) {                                  // small line of the quarters so far
    const lo = Math.min(...v), hi = Math.max(...v), W = 72, H = 24;
    const X = i => 3 + i * (W - 6) / 3, Y = x => H - 3 - (x - lo) / ((hi - lo) || 1) * (H - 6);
    const line = pts => pts.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(x).toFixed(1)}`).join('');
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="all" d="${line(v)}"/><path d="${line(v.slice(0, q + 1))}"/><circle cx="${X(q)}" cy="${Y(v[q])}" r="2.6"/></svg>`;
  }
  function chart() {
    const W = 100 / HAB.quarters.length;
    return `<div class="hchart" role="img" aria-label="KPI trend by quarter">${HAB.quarters.map((qq, i) => `<div class="hq${i === q ? ' on' : ''}" style="width:${W}%">
      <div class="hbars">${HAB.trend.map(([, v], j) => `<i class="c${j}" style="height:${v[i]}%"><em>${v[i]}</em></i>`).join('')}</div><span>${qq.split(' ')[0]}<small> ${qq.split(' ').slice(1).join(' ')}</small></span></div>`).join('')}</div>
      <div class="hleg">${HAB.trend.map(([n], j) => `<span><i class="c${j}"></i>${n}</span>`).join('')}</div>`;
  }
  function tiles() {
    return `<div class="htiles">${HAB.tiles.map(([n, v, f, dir, d1]) => {
      const d = q ? Math.round((v[q] - v[q - 1]) / v[q - 1] * 100) : d1, good = d * dir >= 0;
      return `<div><span>${n}</span><b>${fmt(v[q], f)}</b><div class="tl"><em class="${good ? 'up' : 'dn'}">${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}% vs ${q ? HAB.quarters[q - 1].split(' ')[0] : 'Q4 FY23'}</em>${spark(v, dir)}</div></div>`;
    }).join('')}</div>`;
  }
  function render() {
    box.innerHTML = `<div class="htabs" role="tablist">${HAB.quarters.map((n, i) => `<button type="button" role="tab" aria-selected="${i === q}" data-q="${i}">${n}</button>`).join('')}</div>
      ${chart()}${tiles()}
`;
  }
  box.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (t) { q = +t.dataset.q; render(); box.querySelector(`[data-q="${q}"]`).focus(); } });
  box.addEventListener('change', e => {
    const m = e.target.closest('.m'); if (!m) return;
    const row = HAB.pillars[m.dataset.p][1][m.dataset.m], v = parseFloat(e.target.value), f = e.target.dataset.f;
    if (!isFinite(v) || v < 0) { e.target.value = f === 'a' ? row[1][q] : row[2]; return; }
    if (f === 'a') row[1][q] = v; else row[2] = v;
    render(); box.querySelector(`.m[data-p="${m.dataset.p}"][data-m="${m.dataset.m}"] [data-f="${f}"]`)?.focus();
  });
  render();
}

/* ---------- Redistricting: draw a gerrymander, then test it against random fair maps ---------- */
function redistrict() {
  const N = 10, D = 5, LO = 18, HI = 22, svg = $('#gmap');
  let seed = 11; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const share = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const d1 = (x - 2.5) ** 2 + (y - 3) ** 2, d2 = (x - 7.5) ** 2 + (y - 7) ** 2;
    share.push(Math.min(0.9, Math.max(0.1, 0.385 + 0.46 * Math.exp(-d1 / 7) + 0.22 * Math.exp(-d2 / 3) + (R() - 0.5) * 0.1)));
  }
  const A = share.map(s => Math.round(s * 100));             // blue votes out of 100 per precinct
  const PRE = { strips: '0011223344'.repeat(10),
    blue: '2222222223222333332323334443332233344433223334144322111111441110111114001014444400001104440000000004',
    red: '4444443333444224344342224444334422222433122221333312222133331111113330001101111000100101000000000000' };
  const nb = i => { const x = i % N, y = (i / N) | 0, o = []; if (x) o.push(i - 1); if (x < N - 1) o.push(i + 1); if (y) o.push(i - N); if (y < N - 1) o.push(i + N); return o; };
  let plan = PRE.strips.split('').map(Number), brush = 0, dist = null;

  function score(p) {
    const a = Array(D).fill(0), t = Array(D).fill(0), n = Array(D).fill(0), per = Array(D).fill(0);
    p.forEach((d, i) => {
      a[d] += A[i]; t[d] += 100; n[d]++;
      const x = i % N, y = (i / N) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N || p[Y * N + X] !== d) per[d]++; }
    });
    let seats = 0, wa = 0, wb = 0, tot = 0;
    for (let d = 0; d < D; d++) {
      const b = t[d] - a[d], need = t[d] / 2; tot += t[d];
      if (a[d] > b) { seats++; wa += a[d] - need; wb += b; } else { wb += b - need; wa += a[d]; }
    }
    const pp = per.map((P, d) => n[d] ? 4 * Math.PI * n[d] / P ** 2 : 0);
    return { seats, eg: (wa - wb) / tot, a, t, n, pp: pp.reduce((x, y) => x + y) / D, dev: Math.max(...n.map(k => Math.abs(k - 20) / 20)) };
  }
  function contiguous(p, d) {
    const cs = []; p.forEach((x, i) => { if (x === d) cs.push(i); }); if (!cs.length) return false;
    const seen = new Set([cs[0]]), st = [cs[0]];
    while (st.length) { const i = st.pop(); for (const j of nb(i)) if (p[j] === d && !seen.has(j)) { seen.add(j); st.push(j); } }
    return seen.size === cs.length;
  }
  function sample(rnd) {                                     // grow 5 contiguous districts from random seeds
    for (let tries = 0; tries < 50; tries++) {
      const p = new Int8Array(N * N).fill(-1), cells = [...Array(D)].map(() => []);
      const seeds = new Set(); while (seeds.size < D) seeds.add((rnd() * N * N) | 0);
      [...seeds].forEach((c, d) => { p[c] = d; cells[d].push(c); });
      let left = N * N - D, ok = true;
      while (left) {
        const order = [...Array(D).keys()].sort((a, b) => cells[a].length - cells[b].length || rnd() - 0.5);
        let done = false;
        for (const d of order) {
          const cs = cells[d];
          for (let k = 0; k < 12 && !done; k++) {
            const n = nb(cs[(rnd() * cs.length) | 0]).filter(j => p[j] < 0);
            if (n.length) { const c = n[(rnd() * n.length) | 0]; p[c] = d; cs.push(c); left--; done = true; }
          }
          if (!done) { const fr = []; for (const i of cs) for (const j of nb(i)) if (p[j] < 0) fr.push(j);
            if (fr.length) { const c = fr[(rnd() * fr.length) | 0]; p[c] = d; cs.push(c); left--; done = true; } }
          if (done) break;
        }
        if (!done) { ok = false; break; }
      }
      if (ok && cells.every(c => c.length >= LO && c.length <= HI)) return Array.from(p);
    }
    return null;
  }

  const BLUE = '#2f5fb3', RED = '#c8493a';
  const mix = (c, k) => { const h = c.match(/\w\w/g).map(v => parseInt(v, 16)); return `rgb(${h.map(v => Math.round(255 + (v - 255) * k)).join(',')})`; };
  function draw() {
    const s = score(plan); let h = '';
    plan.forEach((d, i) => {
      const x = (i % N) * 10, y = ((i / N) | 0) * 10, v = share[i], k = 0.18 + Math.abs(v - 0.5) * 1.6;
      h += `<rect x="${x}" y="${y}" width="10" height="10" fill="${mix(v > 0.5 ? BLUE : RED, Math.min(1, k))}"/>`;
    });
    plan.forEach((d, i) => {                                 // district borders
      const x = (i % N) * 10, y = ((i / N) | 0) * 10;
      if (i % N < N - 1 && plan[i + 1] !== d) h += `<line x1="${x + 10}" y1="${y}" x2="${x + 10}" y2="${y + 10}"/>`;
      if (i < N * (N - 1) && plan[i + N] !== d) h += `<line x1="${x}" y1="${y + 10}" x2="${x + 10}" y2="${y + 10}"/>`;
    });
    h += `<rect class="edge" x="0" y="0" width="100" height="100"/>`;
    for (let d = 0; d < D; d++) {                            // label each district with its winner
      let cx = 0, cy = 0, n = 0; plan.forEach((x, i) => { if (x === d) { cx += i % N; cy += (i / N) | 0; n++; } });
      if (!n) continue;
      let best = -1, bd = 1e9; plan.forEach((x, i) => { if (x === d) { const e = (i % N - cx / n) ** 2 + (((i / N) | 0) - cy / n) ** 2; if (e < bd) { bd = e; best = i; } } });
      const X = (best % N) * 10 + 5, Y = ((best / N) | 0) * 10 + 5, win = s.a[d] > s.t[d] - s.a[d];
      h += `<circle cx="${X}" cy="${Y}" r="3.6" fill="${win ? BLUE : RED}" class="lab"/><text x="${X}" y="${Y + 1.4}">${d + 1}</text>`;
    }
    svg.innerHTML = h;
    const broken = [...Array(D).keys()].filter(d => !contiguous(plan, d));
    const egp = Math.round(Math.abs(s.eg) * 1000) / 10;
    $('#gstats').innerHTML = `
      <div><span>Seats</span><b><i style="color:${BLUE}">Blue ${s.seats}</i> · <i style="color:${RED}">Red ${D - s.seats}</i></b></div>
      <div><span>Efficiency gap</span><b>${egp}%</b><em>${egp < 0.5 ? 'balanced' : 'favours ' + (s.eg < 0 ? 'Blue' : 'Red')}</em></div>
      <div><span>Polsby-Popper</span><b>${s.pp.toFixed(2)}</b><em>average compactness</em></div>
      <div><span>Population deviation</span><b>${Math.round(s.dev * 100)}%</b><em>${s.dev <= 0.1 ? 'within ±10%' : 'too unequal'}</em></div>`;
    $('#gwarn').textContent = broken.length ? `District ${broken.map(d => d + 1).join(', ')} is split into pieces. Districts must be contiguous.`
      : s.dev > 0.1 ? 'Some districts are too big or too small. Keep each one between 18 and 22 precincts.' : '';
    $('#gbrush').innerHTML = [...Array(D).keys()].map(d => `<button type="button" aria-pressed="${d === brush}" data-d="${d}">District ${d + 1}<small>${s.n[d]}</small></button>`).join('');
    markYours();
  }
  function cellAt(e) {
    const r = svg.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N);
    return x >= 0 && y >= 0 && x < N && y < N ? y * N + x : -1;
  }
  let painting = false;
  const paint = e => { const i = cellAt(e); if (i >= 0 && plan[i] !== brush) { plan[i] = brush; draw(); } };
  svg.addEventListener('pointerdown', e => { painting = true; svg.setPointerCapture(e.pointerId); paint(e); });
  svg.addEventListener('pointermove', e => { if (painting) paint(e); });
  svg.addEventListener('pointerup', () => { painting = false; });
  svg.addEventListener('pointercancel', () => { painting = false; });
  $('#gbrush').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { brush = +b.dataset.d; draw(); } });
  $('#gpre').addEventListener('click', e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    const k = b.dataset.p;
    plan = k === 'fair' ? sample(Math.random) : PRE[k].split('').map(Number);
    draw();
  });

  // step 3: sample thousands of fair maps and see where this map falls
  const TOTAL = 2000;
  function markYours() {
    const s = score(plan), ok = [...Array(D).keys()].every(d => contiguous(plan, d)) && s.dev <= 0.1;
    $('#ghist').querySelectorAll('.hb').forEach((b, k) => b.classList.toggle('you', ok && k === s.seats));
    if (!dist) { $('#gverdict').textContent = 'Run the sampler to compare your map with thousands of fair ones.'; return; }
    if (!ok) { $('#gverdict').textContent = 'Fix the warning above to compare your map.'; return; }
    const same = dist.seats[s.seats] / dist.n * 100, eg = dist.eg.slice().sort((a, b) => a - b), q = x => eg[Math.floor(x * (eg.length - 1))];
    const outside = s.eg < q(0.025) || s.eg > q(0.975);
    $('#gverdict').innerHTML = `Your map gives Blue <b>${s.seats}</b> of ${D} seats. <b>${same < 1 ? 'Under 1' : Math.round(same)}%</b> of fair maps do the same, and your efficiency gap is ${outside ? '<b>outside</b>' : 'inside'} the range 95% of them fall in. ${outside || same < 5 ? 'That looks like a gerrymander.' : 'That looks like a normal map.'}`;
  }
  function hist() {
    const max = dist ? Math.max(...dist.seats) : 1;
    $('#ghist').innerHTML = [...Array(D + 1).keys()].map(k => {
      const v = dist ? dist.seats[k] : 0;
      const pc = v / (dist?.n || 1) * 100;
      return `<div class="hb"><span class="hv">${dist && v ? (pc < 1 ? '<1' : Math.round(pc)) + '%' : ''}</span><i style="height:${v / max * 100}%"></i><span class="hk">${k}</span></div>`;
    }).join('');
    markYours();
  }
  // a small Sequential Monte Carlo sampler: particles carve one district per stage, get weighted, get resampled
  const P = 48, COLS = ['#9fb0d6', '#d7c08e', '#a9c8a5', '#dba8a3', '#bfb0db'], smc = $('#smc'), stageTxt = $('#smcstage');
  function grow(p, d, size, rnd) {                         // carve one district from the unassigned cells
    const free = []; for (let i = 0; i < N * N; i++) if (p[i] < 0) free.push(i);
    const edge = free.filter(i => nb(i).length < 4 || nb(i).some(j => p[j] >= 0));
    const start = edge[(rnd() * edge.length) | 0], q = p.slice(); q[start] = d; const cs = [start];
    while (cs.length < size) {
      const fr = []; for (const i of cs) for (const j of nb(i)) if (q[j] < 0) fr.push(j);
      if (!fr.length) return null;
      const c = fr[(rnd() * fr.length) | 0]; q[c] = d; cs.push(c);
    }
    let per = 0; for (const i of cs) { per += 4 - nb(i).length; for (const j of nb(i)) if (q[j] !== d) per++; }
    const rest = []; for (let i = 0; i < N * N; i++) if (q[i] < 0) rest.push(i);   // what's left must stay in one piece
    if (rest.length) { const seen = new Set([rest[0]]), st = [rest[0]];
      while (st.length) { const i = st.pop(); for (const j of nb(i)) if (q[j] < 0 && !seen.has(j)) { seen.add(j); st.push(j); } }
      if (seen.size !== rest.length) return null; }
    return { p: q, w: Math.exp(-0.18 * per) };              // weight: more compact districts count for more
  }
  function drawSMC(parts, fade, seats) {
    const [g, w] = hiDPI(smc), cols = 8, gap = 6, cell = (w - gap * (cols - 1)) / cols, line = css('--line');
    g.clearRect(0, 0, w, smc.clientHeight);
    parts.forEach((pt, k) => {
      const x0 = (k % cols) * (cell + gap), y0 = ((k / cols) | 0) * (cell + gap), c = cell / N;
      g.globalAlpha = fade ? 0.25 + 0.75 * (fade[k] ?? 1) : 1;
      for (let i = 0; i < N * N; i++) { const d = pt.p[i]; g.fillStyle = d < 0 ? line : COLS[d]; g.fillRect(x0 + (i % N) * c, y0 + ((i / N) | 0) * c, c + 0.4, c + 0.4); }
      if (seats && seats[k] != null) {                    // badge: how many seats Blue wins on this map
        const r = Math.max(7, cell * 0.2), bx = x0 + cell - r - 2, by = y0 + r + 2;
        g.globalAlpha = 1; g.fillStyle = css('--ink'); g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill();
        g.fillStyle = css('--bg'); g.font = `700 ${Math.round(r * 1.25)}px Inter, system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(seats[k], bx, by + 0.5);
      }
    });
    g.globalAlpha = 1;
  }
  const blank = () => ({ p: Array(N * N).fill(-1), w: 1 });
  function resample(parts, rnd) {
    const tot = parts.reduce((a, b) => a + b.w, 0); if (!tot) return parts.map(blank);
    return parts.map(() => { let r = rnd() * tot, k = 0; while ((r -= parts[k].w) > 0 && k < parts.length - 1) k++; return { p: parts[k].p, w: 1 }; });
  }
  function* batch(rnd, show) {                              // one SMC run of P particles; yields frames when shown
    let parts = Array.from({ length: P }, blank);
    for (let d = 0; d < D - 1; d++) {
      parts = parts.map(pt => { for (let t = 0; t < 6; t++) { const r = grow(pt.p, d, 19 + ((rnd() * 3) | 0), rnd); if (r) return r; } return { p: pt.p, w: 0 }; });
      if (show) { stageTxt.textContent = `Stage ${d + 1} of ${D - 1}: each particle carves out district ${d + 1}`; drawSMC(parts); yield 0.55;
        const mx = Math.max(...parts.map(q => q.w)) || 1; stageTxt.textContent = 'Weight each particle by compactness (faded = low weight)'; drawSMC(parts, parts.map(q => q.w / mx)); yield 0.6; }
      parts = resample(parts, rnd);
      if (show) { stageTxt.textContent = 'Resample: copy high-weight particles, drop low-weight ones'; drawSMC(parts); yield 0.55; }
    }
    parts = parts.map(pt => ({ p: pt.p.map(x => x < 0 ? D - 1 : x), w: 1 }));
    const out = parts.filter(pt => { const n = Array(D).fill(0); pt.p.forEach(x => n[x]++); return n.every(k => k >= LO && k <= HI); });
    if (show) { stageTxt.textContent = 'District 5 is what’s left. Each badge is that map’s Blue seats, and it drops into the histogram.'; drawSMC(parts, null, parts.map(pt => score(pt.p).seats)); yield { w: 1.6, out }; }
    return out;
  }
  let job = 0, run = null;
  $('#grun').onclick = () => {
    cancelAnimationFrame(job);
    dist = { seats: Array(D + 1).fill(0), eg: [], n: 0 };
    let rs = 12345; const rnd = () => (rs = rs * 16807 % 2147483647) / 2147483647;
    let first = !calm.matches, wait = 0, last = 0, gen = batch(rnd, first), shownFirst = false;
    const add = plans => { for (const p of plans) { if (dist.n >= TOTAL) break; const s = score(p.p); dist.seats[s.seats]++; dist.eg.push(s.eg); dist.n++; } };
    const step = now => {
      if (first) {
        if (now - last < wait * 1000) { job = requestAnimationFrame(step); return; }
        const r = gen.next(); last = now;
        if (!r.done) {
          if (typeof r.value === 'object') { add(r.value.out); wait = r.value.w; shownFirst = true; hist(); $('#gcount').textContent = `${dist.n} fair maps sampled`; }
          else wait = r.value;
          job = requestAnimationFrame(step); return;
        }
        if (!shownFirst) add(r.value); first = false;
      } else {
        const t0 = performance.now(); let shown = null;
        while (dist.n < TOTAL && performance.now() - t0 < 14) { const g = batch(rnd, false); let r; do r = g.next(); while (!r.done); add(r.value); shown = r.value; }
        if (shown?.length) { drawSMC(shown, null, shown.map(pt => score(pt.p).seats)); stageTxt.textContent = 'Running more SMC rounds, 48 particles at a time'; }
      }
      $('#gcount').textContent = `${dist.n.toLocaleString('en-US')} fair maps sampled`;
      hist();
      if (dist.n < TOTAL) job = requestAnimationFrame(step);
      else stageTxt.textContent = `Done: ${TOTAL.toLocaleString('en-US')} maps from ${Math.ceil(TOTAL / P)} SMC rounds`;
    };
    job = requestAnimationFrame(step);
  };
  new ResizeObserver(() => drawSMC(Array.from({ length: P }, blank))).observe(smc);
  hist(); draw();
}

function contact() {
  const b = $('#copy');
  b.onclick = async () => {
    try { await navigator.clipboard.writeText('arshadshiju@berkeley.edu'); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the address to copy'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 2000);
  };
}

export function initSections() {
  for (const f of [curve, taxonomy, globe, ask, classify, dashboard, redistrict, contact]) {
    try { f(); } catch (e) { console.error(f.name, e); }
  }
}
