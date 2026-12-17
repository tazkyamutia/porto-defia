/**
 * Designed SVG placeholders, shown until a real image exists at the path
 * referenced in content.js. Deterministic per seed, so layouts stay stable.
 */
const express = require('express');
const router = express.Router();

const PALETTES = [
  { bg: '#783F46', ink: '#F5F2EC', accent: '#E77B45' },
  { bg: '#F3B3C4', ink: '#4A3439', accent: '#D9568A' },
  { bg: '#3F5E8C', ink: '#F5F2EC', accent: '#F2CF5B' },
  { bg: '#F2CF5B', ink: '#4A3439', accent: '#783F46' },
  { bg: '#CDEBDD', ink: '#4A3439', accent: '#E77B45' },
  { bg: '#EAE4D8', ink: '#783F46', accent: '#D9568A' }
];

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function star(cx, cy, r, fill) {
  const k = r * 0.22;
  return `<path d="M${cx} ${cy - r} C${cx + k} ${cy - k} ${cx + k} ${cy - k} ${cx + r} ${cy} C${cx + k} ${cy + k} ${cx + k} ${cy + k} ${cx} ${cy + r} C${cx - k} ${cy + k} ${cx - k} ${cy + k} ${cx - r} ${cy} C${cx - k} ${cy - k} ${cx - k} ${cy - k} ${cx} ${cy - r}Z" fill="${fill}"/>`;
}

function shape(kind, w, h, p) {
  const m = Math.min(w, h);
  switch (kind) {
    case 0: // arch
      return `<path d="M${w * 0.22} ${h} V${h * 0.5} A${w * 0.28} ${w * 0.28} 0 0 1 ${w * 0.78} ${h * 0.5} V${h}Z" fill="${p.accent}" opacity=".9"/>`;
    case 1: // sun
      return `<circle cx="${w * 0.62}" cy="${h * 0.42}" r="${m * 0.26}" fill="${p.accent}"/>`;
    case 2: // stripes
      return Array.from({ length: 9 }, (_, i) => `<rect x="0" y="${h * 0.3 + i * h * 0.06}" width="${w}" height="${h * 0.022}" fill="${p.accent}" opacity="${0.35 + i * 0.07}"/>`).join('');
    case 3: // big star
      return star(w * 0.5, h * 0.46, m * 0.3, p.accent);
    default: // overlapping circles
      return `<circle cx="${w * 0.42}" cy="${h * 0.48}" r="${m * 0.22}" fill="none" stroke="${p.accent}" stroke-width="${m * 0.012}"/><circle cx="${w * 0.58}" cy="${h * 0.48}" r="${m * 0.22}" fill="${p.accent}" opacity=".85"/>`;
  }
}

router.get('/:seed.svg', (req, res) => {
  const seed = String(req.params.seed).slice(0, 80);
  const w = Math.min(Math.max(parseInt(req.query.w, 10) || 800, 40), 2400);
  const h = Math.min(Math.max(parseInt(req.query.h, 10) || 1000, 40), 2400);
  const label = esc(String(req.query.label || seed).slice(0, 60));
  const n = hash(seed);
  const p = PALETTES[n % PALETTES.length];
  const kind = (n >> 3) % 5;
  const fs = Math.round(Math.min(w, h) * 0.034);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
<defs><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0"/></filter></defs>
<rect width="100%" height="100%" fill="${p.bg}"/>
${shape(kind, w, h, p)}
${star(w * 0.12, h * 0.14, Math.min(w, h) * 0.035, p.ink)}
<rect width="100%" height="100%" filter="url(#g)"/>
<text x="${w * 0.06}" y="${h - h * 0.06}" font-family="ui-monospace, Menlo, monospace" font-size="${fs}" letter-spacing="${fs * 0.08}" fill="${p.ink}">${label.toUpperCase()}</text>
<text x="${w - w * 0.06}" y="${h * 0.08}" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="${fs * 0.8}" fill="${p.ink}" opacity=".7">REPLACE ↗</text>
</svg>`;

  res.set('Content-Type', 'image/svg+xml');
  res.set('Cache-Control', 'public, max-age=86400');
  res.send(svg);
});

module.exports = router;
