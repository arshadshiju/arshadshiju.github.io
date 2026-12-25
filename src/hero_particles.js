// Hero: thousands of dots "train" into the name, with a live epoch and loss readout.
// Moving the pointer through the letters scatters them; they converge again.
const NAME = 'ARSHAD';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function initHero() {
  const cv = document.getElementById('scene'), stat = document.getElementById('trainstat');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const g = cv.getContext('2d');
  const probe = document.createElement('i'); probe.style.display = 'none'; document.body.append(probe);
  const css = n => { probe.style.color = `var(${n})`; return getComputedStyle(probe).color; };
  let W = 0, H = 0, dpr = 1, FS = 100, n = 0;
  let px, py, vx, vy, tx, ty, ph, sz, al, loose, back, pv = { x: 0, y: 0 };
  let t = 0, epoch = 0, loss = 1, raf = 0, last = 0, seen = true, ptr = null, still = 0;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const randn = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  let cols = [];

  function targets() {                                       // sample points from the name drawn on a hidden canvas
    const o = document.createElement('canvas'); o.width = W; o.height = H;
    const c = o.getContext('2d');
    FS = Math.min(W * 0.16, H * 0.5);
    c.font = `800 ${FS}px Inter, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(NAME, W / 2, H * 0.52);
    const img = c.getImageData(0, 0, W, H).data, pts = [];
    let step = Math.max(3, Math.round(FS / 31));
    const grab = s => { pts.length = 0; for (let y = 0; y < H; y += s) for (let x = (y / s % 2) * s / 2; x < W; x += s) if (img[(y * W + (x | 0)) * 4 + 3] > 128) pts.push(x, y); };
    grab(step); while (pts.length / 2 > 4000) grab(++step);
    return pts;
  }
  function init(scatter = true) {
    const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    cv.width = W * dpr; cv.height = H * dpr;
    const pts = targets(); const old = n && px ? { px, py } : null;
    n = pts.length / 2;
    loose = new Float32Array(n); back = new Float32Array(n); ph = new Float32Array(n); sz = new Float32Array(n); al = new Uint8Array(n);
    tx = new Float32Array(n); ty = new Float32Array(n); px = new Float32Array(n); py = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
    const order = [...Array(n).keys()].sort(() => rnd() - 0.5);   // shuffle so dots don't travel in tidy rows
    for (let i = 0; i < n; i++) {
      ph[i] = rnd() * 6.283; sz[i] = 0.55 + rnd() * 0.75; al[i] = (rnd() * 4) | 0;   // each dot: its own drift phase, size and opacity
      const j = FS / 31 * 0.3;                                  // a little jitter so the letters look less like a grid
      tx[i] = pts[order[i] * 2] + (rnd() - 0.5) * j; ty[i] = pts[order[i] * 2 + 1] + (rnd() - 0.5) * j;
      if (scatter || !old) { const a = rnd() * 6.283, d = FS * (0.35 + rnd() * 0.9); px[i] = tx[i] + Math.cos(a) * d; py[i] = ty[i] + Math.sin(a) * d * 0.8; loose[i] = rnd() * 1.4; back[i] = 0; }
      else { px[i] = tx[i]; py[i] = ty[i]; back[i] = 1; }
    }
    if (scatter) { t = 0; epoch = 0; }
    if (calm.matches) { px.set(tx); py.set(ty); back.fill(1); loose.fill(0); t = 99; }
    theme(); kick();
  }
  function theme() { cols = [css('--acc'), css('--soft'), css('--line')]; kick(); }

  function step(dt) {
    t += dt; pv.x *= 0.8; pv.y *= 0.8;
    const lr = 0.016 * dt * 60, noise = 0, damp = Math.pow(0.9, dt * 60);          // a gentle spring pulls each dot home
    const A = calm.matches ? 0 : FS * 0.012;                                       // gentle breathing once trained
    const R = Math.max(22, FS * 0.28), R2 = R * R;            // size of the scatter circle around the cursor
    let L = 0, moving = 0;
    for (let i = 0; i < n; i++) {
      const gx = tx[i] + Math.sin(t * 0.9 + ph[i]) * A, gy = ty[i] + Math.cos(t * 0.7 + ph[i] * 1.3) * A;
      const dx = gx - px[i], dy = gy - py[i];
      if (ptr && loose[i] <= 0) {                                // the cursor knocks dots loose, flinging them along its path
        const ex = px[i] - ptr.x, ey = py[i] - ptr.y, d2 = ex * ex + ey * ey;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1, push = 1 - d / R, sp = Math.hypot(pv.x, pv.y);
          vx[i] += pv.x * 0.5 * push + ex / d * (2 + sp * 0.08) * push + randn() * 1.2;
          vy[i] += pv.y * 0.5 * push + ey / d * (2 + sp * 0.08) * push + randn() * 1.2;
          loose[i] = 0.9 + rnd() * 1.1; back[i] = 0;
        }
      }
      const pull = lr * (0.12 + 0.88 * back[i] * back[i]);       // pull builds up slowly, so dots ease back instead of snapping
      let ax = dx * pull, ay = dy * pull, dmp = damp;
      if (loose[i] > 0) { loose[i] -= dt; ax = ay = 0; dmp = Math.pow(0.965, dt * 60); }   // drifting free for a moment
      else if (back[i] < 1) back[i] = Math.min(1, back[i] + dt / 2.2);
      vx[i] = (vx[i] + ax) * dmp + (noise ? randn() * noise : 0);
      vy[i] = (vy[i] + ay) * dmp + (noise ? randn() * noise : 0);
      px[i] += vx[i]; py[i] += vy[i];
      L += dx * dx + dy * dy; if (Math.abs(vx[i]) + Math.abs(vy[i]) > 0.05) moving++;
    }
    loss = L / n / (FS * FS);
    if (loss > 4e-5) epoch += dt * 14;
    return moving;
  }
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const base = Math.max(1, FS / 82), ALPHA = [0.38, 0.58, 0.78, 0.97], FADE = [0.08, 0.3, 0.6, 1], far = FS * 0.9;
    g.fillStyle = '#ffffff';                                    // white dots on the navy hero
    for (let f = 0; f < 4; f++) for (let a = 0; a < 4; a++) {   // dots far from home are faint and grow solid as they arrive
      g.globalAlpha = ALPHA[a] * FADE[f]; g.beginPath();
      for (let i = 0; i < n; i++) {
        if (al[i] !== a) continue;
        const d = Math.hypot(tx[i] - px[i], ty[i] - py[i]), ff = d > far ? 0 : d > far * 0.5 ? 1 : d > far * 0.15 ? 2 : 3;
        if (ff !== f) continue;
        const r = base * sz[i]; g.moveTo(px[i] + r, py[i]); g.arc(px[i], py[i], r, 0, 6.283);
      }
      g.fill();
    }
    g.globalAlpha = 1;
    stat.textContent = `epoch ${Math.floor(epoch)} · loss ${loss < 1e-4 ? loss.toExponential(1) : loss.toFixed(4)}${loss < 4e-5 ? ' · converged' : ''}`;
  }
  function frame(now) {
    raf = 0; const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
    const moving = step(dt); draw();
    still = moving < n * 0.002 && !ptr ? still + 1 : 0;
    if (seen && (still < 30 || !calm.matches)) raf = requestAnimationFrame(frame);   // keeps breathing while on screen
  }
  function kick() { still = 0; if (!raf && seen) { last = 0; raf = requestAnimationFrame(frame); } }

  const at = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointermove', e => { if (calm.matches) return; const q = at(e); if (ptr) { pv.x = clamp(q.x - ptr.x, -40, 40); pv.y = clamp(q.y - ptr.y, -40, 40); } ptr = q; kick(); });
  cv.addEventListener('pointerdown', e => { if (calm.matches) return; ptr = at(e); kick(); });
  const off = () => { ptr = null; kick(); };
  cv.addEventListener('pointerleave', off); cv.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') off(); }); cv.addEventListener('pointercancel', off);
  document.getElementById('retrain').onclick = () => { seed = (seed * 31 + 17) % 2147483647; init(true); };
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) kick(); }).observe(cv);
  let rs = 0; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(() => {
    const r = cv.getBoundingClientRect();
    if (n && Math.abs(r.width - W) < 2 && Math.abs(r.height - H) < 2) return;   // same size: leave the animation alone
    init(!n || t < 3);
  }, 120); }).observe(cv);
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
  (document.fonts?.ready ?? Promise.resolve()).then(() => { init(true); document.body.classList.add('ready'); });
}
