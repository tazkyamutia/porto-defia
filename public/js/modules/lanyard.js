/**
 * Hero lanyard — a ribbon that hangs from the very top of the page with the ID card on its end.
 *
 * A small Verlet rope (gravity, a light breeze, inextensible links) runs at a fixed 120 Hz step.
 * The card hangs off the last link: it swings with the rope, turns in 3D with real inertia
 * (spin from sideways motion, damping, a soft spring that lets it come to rest on a face),
 * and the ribbon narrows where it twists. On first load the card drops in from above.
 *
 * Drag the card to pull and swing it; tap / click / Enter / Space to flip it.
 */
export function initLanyard({ motion }) {
  const root = document.querySelector('[data-lanyard]');
  const hero = root?.closest('.hero');
  if (!root || !hero) return;
  const slot = root.parentElement; // .hx__photos keeps the layout space
  const canvas = root.querySelector('.lny__rope');
  const body = root.querySelector('.lny__body');
  const card = root.querySelector('.lny__card');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  // visitors whose system asks for reduced motion get a calmer version: less breeze, less idle turning
  const calm = document.documentElement.classList.contains('motion-gentle') ? 0.45 : 1;

  hero.appendChild(root);
  root.classList.add('is-live');

  // ── Ribbon tile: pink with little flowers (same palette as the card) ──
  const RW = 22; // ribbon width
  const tile = document.createElement('canvas');
  tile.width = RW * 2; tile.height = 92 * 2;
  const t2 = tile.getContext('2d');
  t2.scale(2, 2);
  t2.fillStyle = '#F4C3CF'; t2.fillRect(0, 0, RW, 92);
  const flower = (x, y, r, petal, centre) => {
    t2.fillStyle = petal;
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
      t2.beginPath(); t2.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.78, 0, Math.PI * 2); t2.fill();
    }
    t2.fillStyle = centre; t2.beginPath(); t2.arc(x, y, r * 0.55, 0, Math.PI * 2); t2.fill();
  };
  flower(7, 12, 3.4, '#FFF7F9', '#9DBE6E');
  flower(16, 34, 3.8, '#E994A8', '#FFF4E9');
  flower(6, 57, 3.2, '#B3CF86', '#FFF7F9');
  flower(15, 78, 3.6, '#FFF7F9', '#E3738D');
  t2.fillStyle = '#E994A8';
  [[17, 4], [4, 25], [18, 50], [9, 70], [3, 88]].forEach(([x, y]) => { t2.beginPath(); t2.arc(x, y, 1.1, 0, Math.PI * 2); t2.fill(); });
  t2.fillStyle = 'rgba(200, 100, 125, .55)'; t2.fillRect(0, 0, 1, 92); t2.fillRect(RW - 1, 0, 1, 92); // hemmed edges
  const pattern = ctx.createPattern(tile, 'repeat');
  const unit = new DOMMatrix().scale(0.5, 0.5);

  // ── Rope state ──
  const N = 18;
  const nodes = Array.from({ length: N }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
  const anchor = { x: 0, y: -30 };
  let seg = 10, scale = 1, cardH = 300, dpr = 1, W = 0, H = 0;
  let spin = 0, spinV = 0, faceTarget = null, rot = 0, time = 0;
  let grab = null, flipping = false;

  function layout(drop) {
    const hr = hero.getBoundingClientRect();
    const sr = slot.getBoundingClientRect();
    const cs = getComputedStyle(slot);
    scale = parseFloat(cs.getPropertyValue('--lny-scale')) || 1;
    const lift = parseFloat(cs.getPropertyValue('--lny-drop')) || 60;
    W = hr.width; H = hr.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    cardH = body.offsetHeight * scale;
    const ax = sr.left - hr.left + sr.width / 2;
    const endY = sr.top - hr.top + lift; // where the clip rests
    seg = (endY - anchor.y) / (N - 1);
    if (drop === null) { // resize: carry the rope along, no new drop
      const shift = ax - anchor.x;
      anchor.x = ax;
      nodes.forEach((n) => { n.x += shift; n.px += shift; });
      return;
    }
    anchor.x = ax;
    nodes.forEach((n, i) => {
      n.x = n.px = anchor.x;
      n.y = n.py = drop
        ? anchor.y - (N - 1 - i) * 2 - cardH * 0.4 // bunched up just above the page: it falls in
        : anchor.y + i * seg;
    });
    if (drop) nodes.forEach((n, i) => { n.px = n.x - i * 0.06; }); // a slight sideways push so it swings as it lands
  }

  // ── Physics ──
  const G = 2600; // px/s²
  function step(dt) {
    time += dt;
    const keep = Math.exp(-2.1 * dt);
    const breeze = motion ? (Math.sin(time * 0.53) * 0.7 + Math.sin(time * 1.31 + 1.7) * 0.3) * 55 * calm : 0;
    for (let i = 1; i < N; i++) {
      const n = nodes[i];
      if (i === N - 1 && grab) continue;
      const vx = (n.x - n.px) * keep, vy = (n.y - n.py) * keep;
      n.px = n.x; n.py = n.y;
      n.x += vx + breeze * (i / N) * dt * dt;
      n.y += vy + G * dt * dt;
    }
    const end = nodes[N - 1];
    if (grab) {
      const lx = end.x, ly = end.y;
      end.x += (grab.tx - end.x) * 0.45;
      end.y += (grab.ty - end.y) * 0.45;
      end.px = lx; end.py = ly;
    }
    for (let it = 0; it < 14; it++) {
      nodes[0].x = anchor.x; nodes[0].y = anchor.y;
      for (let i = 0; i < N - 1; i++) {
        const a = nodes[i], b = nodes[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.0001;
        if (d <= seg) continue; // a ribbon can go slack, it just can't stretch
        const diff = (d - seg) / d;
        let wa = i === 0 ? 0 : 0.5, wb = 0.5;
        if (i + 1 === N - 1) { wb = grab ? 0 : 0.2; wa = i === 0 ? 0 : 1 - wb; } // the card is heavy
        if (i === 0) wb = grab ? 0 : 1;
        if (wa + wb === 0) continue;
        a.x += dx * diff * wa; a.y += dy * diff * wa;
        b.x -= dx * diff * wb; b.y -= dy * diff * wb;
      }
    }
    // 3D turn: sideways motion twists the card; it slows down and settles on a face
    const vx = (end.x - end.px) / dt;
    spinV += vx * 2.2 * dt * (grab ? 1.6 : 1);
    spinV *= Math.exp(-1.7 * dt);
    if (!grab) {
      if (faceTarget === null && Math.abs(spinV) < 140) faceTarget = Math.round(spin / 180) * 180;
      if (faceTarget !== null) {
        spinV += (faceTarget - spin) * (flipping ? 16 : 9) * dt;
        if (flipping) spinV *= Math.exp(-2.4 * dt);
        if (Math.abs(faceTarget - spin) < 0.5 && Math.abs(spinV) < 4) { spin = faceTarget; spinV = 0; flipping = false; }
      }
    }
    if (Math.abs(spinV) > 140 && !flipping) faceTarget = null;
    spin += spinV * dt;
    // 2D swing follows the last stretch of ribbon
    // (only while that stretch is taut — a slack, falling ribbon leaves the card upright)
    const prev = nodes[N - 4];
    const reach = Math.hypot(end.x - prev.x, end.y - prev.y);
    let target = 0;
    if (reach > seg * 2.4 && end.y > prev.y - seg) target = (-Math.atan2(end.x - prev.x, end.y - prev.y) * 180) / Math.PI;
    target = Math.max(-70, Math.min(70, target));
    rot += (target - rot) * 0.12;
  }

  // ── Render ──
  const pts = [];
  function spline() {
    pts.length = 0;
    for (let i = 0; i < N - 1; i++) {
      const p0 = nodes[Math.max(0, i - 1)], p1 = nodes[i], p2 = nodes[i + 1], p3 = nodes[Math.min(N - 1, i + 2)];
      for (let s = 0; s < 3; s++) {
        const t = s / 3, t2 = t * t, t3 = t2 * t;
        pts.push({
          x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
        });
      }
    }
    pts.push({ x: nodes[N - 1].x, y: nodes[N - 1].y });
  }

  function draw() {
    const shown = spin + (motion && !grab ? Math.sin(time * 0.7) * 9 * calm : 0);
    spline();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // soft shadow under the ribbon
    ctx.strokeStyle = 'rgba(60, 40, 25, .10)'; ctx.lineWidth = RW * 0.8; ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x + 4, p.y + 5) : ctx.moveTo(p.x + 4, p.y + 5))); ctx.stroke();
    let acc = 0;
    const last = pts.length - 1;
    for (let k = 0; k < last; k++) {
      const p = pts[k], q = pts[k + 1];
      const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy);
      if (len < 0.01) continue;
      // the twist spreads up the ribbon from the card: narrower where it's edge-on
      const tw = ((shown * Math.PI) / 180) * Math.pow(k / last, 1.6);
      const face = Math.abs(Math.cos(tw));
      const ws = 0.18 + 0.82 * face;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.scale(ws, 1);
      pattern.setTransform(unit.translate(-RW, -acc * 2));
      ctx.fillStyle = pattern;
      ctx.fillRect(-RW / 2, -0.6, RW, len + 1.2);
      if (face < 0.98) { ctx.fillStyle = `rgba(120, 50, 70, ${(1 - face) * 0.28})`; ctx.fillRect(-RW / 2, -0.6, RW, len + 1.2); }
      ctx.restore();
      acc += len;
    }
    const end = nodes[N - 1];
    body.style.transform = `translate3d(${end.x}px, ${end.y}px, 0) rotate(${rot}deg) scale(${scale})`;
    card.style.transform = `rotateY(${shown}deg)`;
    const back = ((Math.round(spin / 180) % 2) + 2) % 2 === 1;
    if (card.getAttribute('aria-pressed') !== String(back)) card.setAttribute('aria-pressed', String(back));
  }

  // ── Loop (paused while the hero is off screen) ──
  let last = 0, accum = 0, running = false, raf = 0;
  const DT = 1 / 120;
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now; accum += dt;
    while (accum >= DT) { step(DT); accum -= DT; }
    draw();
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (running) return; running = true; last = 0; raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);

  // ── Interaction ──
  function flip() {
    const base = Math.round(spin / 180) * 180;
    faceTarget = base + (spinV < -20 ? -180 : 180); flipping = true;
  }
  const local = (e) => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  card.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const p = local(e), end = nodes[N - 1];
    grab = { id: e.pointerId, ox: p.x - end.x, oy: p.y - end.y, tx: end.x, ty: end.y, sx: e.clientX, sy: e.clientY, moved: 0 };
    faceTarget = null; flipping = false;
    card.setPointerCapture(e.pointerId);
    card.classList.add('is-grabbed');
  });
  card.addEventListener('pointermove', (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const p = local(e);
    grab.tx = p.x - grab.ox; grab.ty = p.y - grab.oy;
    grab.moved = Math.max(grab.moved, Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy));
  });
  const release = (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const tap = grab.moved < 6;
    const end = nodes[N - 1];
    end.px = end.x - (end.x - end.px) * 0.6; // let go a little softer than the pull
    end.py = end.y - (end.y - end.py) * 0.6;
    grab = null;
    card.classList.remove('is-grabbed');
    if (tap) flip();
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });

  // ── Size ──
  layout(motion);
  let rz = 0;
  const relayout = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => layout(null)); };
  new ResizeObserver(relayout).observe(hero);
  document.fonts?.ready.then(relayout);
  draw();
}
