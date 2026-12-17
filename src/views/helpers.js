const fs = require('fs');
const path = require('path');

const PUBLIC = path.join(__dirname, '..', '..', 'public');
const existsCache = new Map();
const isProd = process.env.NODE_ENV === 'production';

/** HTML-escape any value. */
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Join template fragments, skipping falsy values. */
const html = (parts) => parts.filter(Boolean).join('');

function fileExists(src) {
  if (isProd && existsCache.has(src)) return existsCache.get(src);
  const ok = fs.existsSync(path.join(PUBLIC, src));
  existsCache.set(src, ok);
  return ok;
}

/** Resolve an image: the real file if present, otherwise a designed placeholder. */
function imgSrc(src, w = 800, h = 1000, label) {
  if (src && fileExists(src)) return src;
  const seed = path.basename(src || 'image', path.extname(src || '')).replace(/[^a-z0-9-]/gi, '') || 'image';
  return `/ph/${seed}.svg?w=${w}&h=${h}&label=${encodeURIComponent(label || seed.replace(/-/g, ' '))}`;
}

/**
 * <img> with dimensions (prevents layout shift), lazy loading and async decode.
 * opts: { w, h, alt, cls, eager, label, attrs }
 */
function img(src, opts = {}) {
  const { w = 800, h = 1000, alt = '', cls = '', eager = false, label, attrs = '' } = opts;
  return `<img src="${esc(imgSrc(src, w, h, label))}" width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${attrs}>`;
}

/** Lucide icon placeholder (hydrated client-side). */
const icon = (name, cls = '') => `<i data-lucide="${name}"${cls ? ` class="${cls}"` : ''} aria-hidden="true"></i>`;

/** Four-point sparkle — the site's signature mark (borrowed from the printed portfolio). */
const sparkle = (cls = '') =>
  `<svg class="sparkle ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z"/></svg>`;

const pad = (n) => String(n).padStart(2, '0');

/* ──────────────────────────────────────────────────────────────
   Craft kit — the scrapbook / sewing-table props, drawn in SVG.
   ────────────────────────────────────────────────────────────── */

const BUTTON_COLORS = { pink: '#D9568A', butter: '#F2CF5B', denim: '#4A6A99', burgundy: '#783F46', orange: '#E77B45', mint: '#9FD3BC', cream: '#F3EAD7', brown: '#8A5A3B' };

/** Patterned button faces (defined once in layout.js <defs>). */
const BUTTON_PATTERNS = {
  'ging-pink': 'url(#pat-ging-pink)', 'leaf-green': 'url(#pat-leaf)', 'dots-orange': 'url(#pat-dots-orange)',
  'check-yellow': 'url(#pat-check-yellow)', 'ging-green': 'url(#pat-ging-green)', 'dots-purple': 'url(#pat-dots-purple)',
  'flower-sky': 'url(#pat-flower-sky)'
};

/** A four-hole sewing button with a thick thread cross. `color` = name, hex or pattern key. */
const sewButton = (color = 'pink', cls = '') => {
  const fill = BUTTON_PATTERNS[color] || BUTTON_COLORS[color] || color;
  return `<svg class="sbtn ${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${fill}"/><circle cx="20" cy="20" r="19" fill="url(#btn-shade)"/><circle cx="20" cy="20" r="13.5" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="2"/><g fill="rgba(0,0,0,.4)"><circle cx="16" cy="16" r="2.3"/><circle cx="24" cy="16" r="2.3"/><circle cx="16" cy="24" r="2.3"/><circle cx="24" cy="24" r="2.3"/></g><path d="M16 16L24 24M24 16L16 24" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/><path d="M16 16L24 24" stroke="rgba(0,0,0,.12)" stroke-width=".6" transform="translate(.6 .6)"/></svg>`;
};

/** Level 1–5 rendered as sewing buttons (filled vs. ghost). */
const level = (n) =>
  `<span class="level" role="img" aria-label="Proficiency ${n} of 5">${Array.from({ length: 5 }, (_, i) => sewButton(i < n ? ['check-yellow', 'ging-pink', 'dots-orange', 'leaf-green', 'flower-sky'][i] : 'rgba(255,255,255,.12)', i < n ? 'on' : 'off')).join('')}</span>`;

let doilyN = 0;
/** Paper doily: scalloped edge, rings of punched holes and petals. Colour = currentColor. */
const doily = (cls = '') => {
  const id = `doily-${++doilyN}`;
  const ring = (r, count, draw) => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return draw((r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2), ((a * 180) / Math.PI).toFixed(1));
  }).join('');
  const dot = (rad) => (x, y) => `<circle cx="${x}" cy="${y}" r="${rad}"/>`;
  const petal = (rx, ry) => (x, y, deg) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${+deg + 90} ${x} ${y})"/>`;
  return `<svg class="doily ${cls}" viewBox="-100 -100 200 200" aria-hidden="true"><defs><mask id="${id}"><g fill="#fff"><circle r="88"/>${ring(89, 44, dot(7.5))}</g><g fill="#000">${ring(83, 44, dot(2.2))}${ring(74, 30, petal(2.6, 6.5))}${ring(62, 30, dot(2))}${ring(52, 18, petal(4, 9))}${ring(39, 18, dot(1.8))}${ring(29, 10, petal(3.2, 7))}<circle r="8"/></g></mask></defs><rect x="-100" y="-100" width="200" height="200" fill="currentColor" mask="url(#${id})"/></svg>`;
};

/** Metal binder clip. */
const binderClip = (cls = '') =>
  `<svg class="bclip ${cls}" viewBox="0 0 64 54" aria-hidden="true"><path d="M17 26 L22 3 Q32 -1 42 3 L47 26" fill="none" stroke="#BDBDBD" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 26 L22 3 Q32 -1 42 3 L47 26" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/><path d="M6 25 H58 L53 50 H11 Z" fill="#1d1d1d"/><path d="M8 27 H56 L55 31 H9 Z" fill="#555"/></svg>`;

/** Washi tape strip (pattern set by modifier class). */
const tape = (variant = 'dots', cls = '') => `<span class="tape tape--${variant} ${cls}" aria-hidden="true"></span>`;

/** Name rendered as fabric patch letters (each letter a different fabric). */
const FABRICS = ['denim', 'ging', 'dots', 'burg', 'butter', 'pink', 'mint'];
const patchWord = (word, offset = 0) =>
  [...word].map((c, i) => `<span class="patch ch" data-l="${esc(c)}"><span class="patch__fill fab--${FABRICS[(i + offset) % FABRICS.length]}">${esc(c)}</span></span>`).join('');

/** Small square chips for tools (abbreviations, not brand logos). */
const TOOL_ABBR = { Photoshop: 'Ps', Illustrator: 'Ai', Lightroom: 'Lr', Figma: 'Fg', Canva: 'Cv', CapCut: 'Cc', Instagram: 'Ig', 'Google Docs': 'Dc', iPhone: 'Ph', 'Sony α': 'α' };
const toolChips = (tools) =>
  `<span class="chips">${tools.map((t) => `<span class="chip" title="${esc(t)}"><b aria-hidden="true">${esc(TOOL_ABBR[t] || t.slice(0, 2))}</b><span class="sr-only">${esc(t)}</span></span>`).join('')}</span>`;

/* ── Scrapbook-cover kit: shaped buttons, ransom-note letters, pearls, metal stars ── */

const starPoints = (cx, cy, ro, ri, n = 5) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI / n) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

const SHAPES = {
  round: (a) => `<circle cx="20" cy="20" r="19" ${a}/>`,
  flower: (a) => `<g ${a}>${Array.from({ length: 5 }, (_, i) => {
    const t = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return `<circle cx="${(20 + 10 * Math.cos(t)).toFixed(2)}" cy="${(20 + 10 * Math.sin(t)).toFixed(2)}" r="9"/>`;
  }).join('')}<circle cx="20" cy="20" r="10"/></g>`,
  heart: (a) => `<path d="M20 36 C6 26 1.5 17 5.5 9.5 C9.5 2.5 18 3.5 20 11 C22 3.5 30.5 2.5 34.5 9.5 C38.5 17 34 26 20 36Z" ${a}/>`,
  star: (a) => `<polygon points="${starPoints(20, 21, 18, 8.5)}" stroke-linejoin="round" ${a}/>`
};
const FILLS = BUTTON_PATTERNS;

/** Big decorative button in a shape: round | flower | heart | star. `fill` = colour name, hex or pattern key. */
const shapeButton = (shape = 'round', fill = 'pink', cls = '', holes = 4) => {
  const draw = SHAPES[shape] || SHAPES.round;
  const color = FILLS[fill] || BUTTON_COLORS[fill] || fill;
  const strokeFix = shape === 'star' ? 'stroke-width="3"' : '';
  const holePos = holes === 0 ? [] : holes === 2 ? [[17, 20], [23, 20]] : [[16.5, 16.5], [23.5, 16.5], [16.5, 23.5], [23.5, 23.5]];
  return `<svg class="shbtn shbtn--${shape} ${cls}" viewBox="-2 -2 44 44" aria-hidden="true">
    ${draw(`fill="${color}" stroke="${color}" ${strokeFix}`)}
    ${draw(`fill="url(#btn-shade)" stroke="none"`)}
    <g transform="translate(20 20) scale(.72) translate(-20 -20)">${draw('fill="none" stroke="rgba(0,0,0,.16)" stroke-width="2.6"')}</g>
    <g fill="rgba(0,0,0,.4)">${holePos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1"/>`).join('')}</g>
  </svg>`;
};

/** Ransom-note letters cut from magazines — every letter a different scrap. */
const ransom = (word, cls = '') =>
  `<span class="ransom ${cls}" aria-label="${esc(word)}" role="img">${[...word]
    .map((c, i) => (c === ' ' ? '<span class="ransom__gap"></span>' : `<span class="rn rn--${(i * 7 + 3) % 8}" aria-hidden="true">${esc(c)}</span>`))
    .join('')}</span>`;

const pearl = (cls = '') => `<span class="pearl ${cls}" aria-hidden="true"></span>`;
const metalStar = (cls = '') =>
  `<svg class="mstar ${cls}" viewBox="0 0 24 24" aria-hidden="true"><polygon points="${starPoints(12, 12.6, 11.5, 4.8)}" fill="url(#metal)" stroke="#7d7d7d" stroke-width=".6" stroke-linejoin="round"/></svg>`;

/* Brand marks for the About "Tools" list, drawn inline so they stay crisp at any size. */
const TOOL_LOGOS = {
  'Microsoft Office': '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="10.5" height="10.5" fill="#F25022"/><rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00"/><rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF"/><rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900"/></svg>',
  'Google Workspace': '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
  CapCut: '<img src="/images/logos/capcut.png" alt="" width="736" height="736" class="tool-logo__img tool-logo__img--capcut" loading="lazy" decoding="async">',
  Canva: '<img src="/images/logos/canva.webp" alt="" width="980" height="980" class="tool-logo__img tool-logo__img--canva" loading="lazy" decoding="async">'
};
const toolLogo = (name) => `<span class="tool-logo" aria-hidden="true">${TOOL_LOGOS[name] || ''}</span>`;

module.exports = { esc, html, img, imgSrc, icon, sparkle, level, pad, sewButton, doily, binderClip, tape, patchWord, toolChips, shapeButton, ransom, pearl, metalStar, toolLogo };
