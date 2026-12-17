/**
 * Embroidery kit — satin-stitch letters and iron-on patches, drawn in SVG.
 * Thread textures live in shared <defs> (threadDefs(), injected once by layout.js).
 */
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** name: [base, highlight, shadow] */
const THREADS = {
  red: ['#E5482C', '#F27A5C', '#B8321A'],
  cherry: ['#D8323F', '#EC6470', '#A61F2B'],
  green: ['#7D9B34', '#A0BC57', '#5C7623'],
  olive: ['#8BAA3C', '#ADC85E', '#6A8628'],
  sky: ['#6FC2DA', '#9AD8EA', '#4A9DB6'],
  navy: ['#26457A', '#3D61A0', '#172E55'],
  pink: ['#F2A0B8', '#F9C6D5', '#D9799A'],
  rose: ['#E3628C', '#F08DAE', '#BF4570'],
  blush: ['#F7CCD8', '#FDE6EC', '#E3A6B7'],
  yellow: ['#F4C534', '#FADC6E', '#D6A515'],
  mint: ['#A9D8C4', '#CDEADD', '#7FB9A0'],
  lav: ['#C7B4E6', '#DED2F3', '#A48CCF'],
  orange: ['#F07A2C', '#F7A060', '#C95E18'],
  cream: ['#FBF4E6', '#FFFFFF', '#DCCFB6'],
  leaf: ['#5E9E4A', '#83BD6C', '#437A33']
};

const t = (name) => `url(#th-${name})`;
const edge = (name) => THREADS[name][2];

/** Shared defs: one diagonal satin-stitch pattern per thread colour, plus puff + shadow. */
function threadDefs() {
  const pats = Object.entries(THREADS)
    .map(([n, [b, l, d]]) => `<pattern id="th-${n}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><rect width="4" height="4" fill="${b}"/><rect width="1.5" height="4" fill="${l}" opacity=".85"/><rect x="3.1" width=".55" height="4" fill="${d}" opacity=".7"/></pattern>`)
    .join('');
  return `${pats}
    <linearGradient id="puff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    <linearGradient id="soft-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>
    <filter id="emb-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.2" stdDeviation="1.6" flood-color="#2a1a10" flood-opacity=".32"/></filter>`;
}

/* ── Small embroidered motifs (centred on 0,0) ───────────────────────── */
const starPts = (cx, cy, ro, ri, n = 5) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI / n) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
const MOTIFS = {
  star: (c, s = 1) => `<polygon points="${starPts(0, 0, 8 * s, 3.6 * s)}" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width=".6" stroke-linejoin="round"/>`,
  dot: (c, s = 1) => `<circle r="${3.6 * s}" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width=".5"/>`,
  heart: (c, s = 1) => `<path transform="scale(${0.45 * s})" d="M0 14 C-14 4 -18 -6 -12 -12 C-7 -17 -1 -14 0 -8 C1 -14 7 -17 12 -12 C18 -6 14 4 0 14Z" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`,
  flower: (c, s = 1) => `<g transform="scale(${s})">${Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2;
    return `<circle cx="${(4 * Math.cos(a)).toFixed(2)}" cy="${(4 * Math.sin(a)).toFixed(2)}" r="3.4" fill="${c}"/>`;
  }).join('')}<circle r="2.3" fill="#F4C534"/></g>`
};

/* ── Embroidered capital letters ─────────────────────────────────────── */
/** Fredoka 700 ink box per capital at 100px: [inkStart, inkEnd] from the glyph origin. Measured, so every letter gets the same side margin. */
const INK = {
  A: [0, 71], B: [2, 60], C: [1, 63], D: [2, 65], E: [3, 60], F: [3, 60], G: [3, 68], H: [2, 63], I: [2, 22], J: [1, 50],
  K: [3, 58], L: [4, 56], M: [2, 79], N: [2, 65], O: [1, 71], P: [3, 59], Q: [1, 78], R: [3, 60], S: [0, 54], T: [1, 63],
  U: [2, 65], V: [1, 72], W: [0, 94], X: [0, 69], Y: [-1, 64], Z: [1, 59]
};
const PAD = 8; // room for the 11-unit edge stroke on each side
/** Per-letter look, after the reference alphabet. Motif positions are relative to the letter's ink box. */
const LETTERS = {
  A: { thread: 'red', stitch: '#FAB8A2', motifs: [['heart', '#FCE3EA', 35.5, 62, 0.75]] },
  D: { thread: 'green', stitch: '#DCE9A4', motifs: [['star', '#D8323F', 11, 17], ['star', '#D8323F', 50, 56, 0.9]] },
  E: { thread: 'sky', stitch: '#F4C534', motifs: [['star', '#F4C534', 15, 14]] },
  F: { thread: 'navy', stitch: '#86A4D8', motifs: [['dot', '#F08DA8', 13.5, 10], ['dot', '#F08DA8', 44.5, 10], ['dot', '#F08DA8', 13.5, 61]] },
  I: { thread: 'olive', stitch: '#D3E39E', motifs: [['flower', '#FCE3EA', 10, 13, 0.75]] }
};
const FALLBACK = ['pink', 'yellow', 'sky', 'orange', 'rose', 'green', 'navy'];
const STITCH = { pink: '#FCE3EA', yellow: '#FFF3C2', sky: '#F4C534', orange: '#FFD9A8', rose: '#FCE3EA', green: '#DCE9A4', navy: '#86A4D8' };
const CAP_TOP = 23; // baseline 92 minus cap height

function embLetter(ch, i = 0, cls = '') {
  const c = ch.toUpperCase();
  const fb = FALLBACK[i % FALLBACK.length];
  const spec = LETTERS[c] || { thread: fb, stitch: STITCH[fb], motifs: [] };
  const [a, b] = INK[c] || [2, 62];
  const w = b - a + PAD * 2;
  const x = PAD - a;
  const text = (attrs) => `<text x="${x}" y="92" font-family="Fredoka, 'Arial Rounded MT Bold', sans-serif" font-weight="700" font-size="100" ${attrs}>${esc(c)}</text>`;
  return `<svg class="emb ch ${cls}" viewBox="0 0 ${w} 112" style="width:${(w / 112).toFixed(3)}em;height:1em" aria-hidden="true">
    <g filter="url(#emb-shadow)">
      ${text(`fill="${edge(spec.thread)}" stroke="${edge(spec.thread)}" stroke-width="11" stroke-linejoin="round"`)}
      ${text(`fill="${t(spec.thread)}"`)}
      ${text('fill="url(#puff)"')}
      ${text(`fill="none" stroke="${spec.stitch}" stroke-width="2.3" stroke-dasharray="5 3.6" stroke-linecap="round" stroke-linejoin="round"`)}
      ${spec.motifs.map(([m, col, mx, my, s]) => `<g transform="translate(${PAD + mx} ${CAP_TOP + my})">${MOTIFS[m](col, s)}</g>`).join('')}
    </g>
  </svg>`;
}

/** A word in embroidered capitals; screen readers get the plain word. */
const embWord = (word, cls = '') =>
  `<span class="embword ${cls}" role="img" aria-label="${esc(word)}">${[...word].map((c, i) => embLetter(c, i)).join('')}</span>`;

/* ── Soft dimensional capitals (hero) ────────────────────────────────── */
/** Clean, puffy letters: solid fill, a shallow darker extrusion, a soft highlight and one faint running stitch. name: [fill, extrusion] */
const SOFT = { sage: ['#8FA66A', '#6F8650'], sky: ['#79B9D0', '#5A97AE'], navy: ['#263F65', '#172A47'], coral: ['#D96B5F', '#B5534A'] };
const SOFT_ORDER = { D: 'sage', E: 'sky', F: 'navy', I: 'sage', A: 'coral' };
const SOFT_CYCLE = ['sage', 'sky', 'navy', 'coral'];

/** Chewy ink box per capital at 100px: [inkStart, inkEnd] from the glyph origin (measured), so the letters sit evenly. */
const SOFT_INK = {
  A: [2, 53], B: [2, 47], C: [0, 47], D: [2, 54], E: [2, 46], F: [2, 44], G: [-1, 55], H: [2, 51], I: [-2, 38], J: [-3, 40],
  K: [2, 53], L: [2, 50], M: [3, 71], N: [2, 61], O: [1, 51], P: [2, 49], Q: [1, 52], R: [2, 51], S: [0, 36], T: [-6, 46],
  U: [2, 56], V: [0, 51], W: [2, 64], X: [-2, 52], Y: [0, 48], Z: [0, 45]
};

function softLetter(ch, i = 0) {
  const c = ch.toUpperCase();
  const [fill, deep] = SOFT[SOFT_ORDER[c] || SOFT_CYCLE[i % 4]];
  const [a, b] = SOFT_INK[c] || [2, 50];
  const pad = 4;
  const w = b - a + pad * 2;
  const x = pad - a;
  const text = (attrs, dy = 0) => `<text x="${x}" y="${86 + dy}" font-family="Chewy, 'Arial Rounded MT Bold', sans-serif" font-weight="400" font-size="100" ${attrs}>${esc(c)}</text>`;
  return `<svg class="soft ch" viewBox="0 0 ${w} 104" style="width:${(w / 104).toFixed(3)}em;height:1em" aria-hidden="true">
    ${text(`fill="${deep}" stroke="${deep}" stroke-width="3" stroke-linejoin="round"`, 5)}
    ${text(`fill="${fill}" stroke="${fill}" stroke-width="3" stroke-linejoin="round"`)}
    ${text('fill="url(#soft-sheen)"')}
    ${text('fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="1.6" stroke-dasharray="4.5 4" stroke-linecap="round"')}
  </svg>`;
}

/** A word in soft capitals; screen readers get the plain word. */
const softWord = (word, cls = '') =>
  `<span class="softword ${cls}" role="img" aria-label="${esc(word)}">${[...word].map((c, i) => softLetter(c, i)).join('')}</span>`;

/** Embroidered script (CSS layers: thick edge, satin fill, running stitch). Text stays real text. */
const embScript = (text, cls = '') => {
  const v = esc(text);
  return `<span class="embscript ${cls}"><span class="embscript__edge">${v}</span><span class="embscript__fill" aria-hidden="true">${v}</span><span class="embscript__stitch" aria-hidden="true">${v}</span></span>`;
};

/* ── Iron-on patches ─────────────────────────────────────────────────── */
const heartPath = 'M50 88 C20 68 6 50 12 32 C18 14 40 12 50 28 C60 12 82 14 88 32 C94 50 80 68 50 88Z';
const ring = (r, n, draw) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return draw(50 + r * Math.cos(a), 50 + r * Math.sin(a), (a * 180) / Math.PI);
}).join('');

/** Each shape: body(attrs) = the patch silhouette; extra = embroidered details on top; thread = default colour. */
const PATCHES = {
  heart: { thread: 'rose', body: (a) => `<path d="${heartPath}" ${a}/>` },
  candy: {
    thread: 'mint', body: (a) => `<path d="${heartPath}" ${a}/>`,
    extra: (o) => `<text x="50" y="${o.text && o.text.length > 3 ? 58 : 62}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${o.text && o.text.length > 3 ? 20 : 28}" fill="${t('cherry')}" stroke="${edge('cherry')}" stroke-width=".8">${esc(o.text || 'HI!')}</text>`
  },
  letter: {
    thread: 'blush', body: (a) => `<path d="${heartPath}" ${a}/>`,
    extra: (o) => `<text x="50" y="66" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="40" fill="${t('cream')}" stroke="#E3A6B7" stroke-width="1.2">${esc(o.text || 'D')}</text>`
  },
  star: { thread: 'pink', body: (a) => `<polygon points="${starPts(50, 54, 46, 20)}" stroke-linejoin="round" ${a}/>` },
  daisy: {
    thread: 'blush',
    body: (a) => `<g ${a}>${ring(26, 6, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21"/>`)}<circle cx="50" cy="50" r="26"/></g>`,
    extra: () => `<circle cx="50" cy="50" r="12" fill="${t('yellow')}" stroke="${edge('yellow')}" stroke-width="1"/>`
  },
  cherry: {
    thread: 'blush',
    body: (a) => `<g ${a}>${ring(38, 16, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/>`)}<circle cx="50" cy="50" r="39"/></g>`,
    extra: () => `<path d="M38 66 C40 48 48 36 58 28 M62 64 C60 48 58 38 58 28" fill="none" stroke="${edge('leaf')}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M58 28 C66 20 76 22 78 28 C70 34 62 32 58 28Z" fill="${t('leaf')}" stroke="${edge('leaf')}" stroke-width=".8"/>
      <circle cx="38" cy="68" r="11" fill="${t('cherry')}" stroke="${edge('cherry')}" stroke-width="1.2"/><circle cx="62" cy="66" r="11" fill="${t('cherry')}" stroke="${edge('cherry')}" stroke-width="1.2"/>
      <circle cx="34" cy="64" r="2.6" fill="#fff" opacity=".7"/><circle cx="58" cy="62" r="2.6" fill="#fff" opacity=".7"/>`
  },
  bow: {
    thread: 'pink',
    body: (a) => `<g ${a}><path d="M50 44 C36 22 6 20 8 42 C10 62 36 60 50 50Z"/><path d="M50 44 C64 22 94 20 92 42 C90 62 64 60 50 50Z"/><path d="M46 50 L30 88 L40 84 L48 92 L52 52Z"/><path d="M54 50 L70 88 L60 84 L52 92 L48 52Z"/><rect x="41" y="38" width="18" height="18" rx="6"/></g>`
  },
  butterfly: {
    thread: 'lav',
    body: (a) => `<g ${a}><ellipse cx="30" cy="36" rx="22" ry="18" transform="rotate(-25 30 36)"/><ellipse cx="70" cy="36" rx="22" ry="18" transform="rotate(25 70 36)"/><ellipse cx="34" cy="66" rx="15" ry="13" transform="rotate(20 34 66)"/><ellipse cx="66" cy="66" rx="15" ry="13" transform="rotate(-20 66 66)"/></g>`,
    extra: () => `<rect x="46.5" y="26" width="7" height="52" rx="3.5" fill="${t('rose')}" stroke="${edge('rose')}" stroke-width=".8"/>
      <path d="M48 28 C44 18 40 14 36 13 M52 28 C56 18 60 14 64 13" stroke="${edge('rose')}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="36" r="5" fill="${t('pink')}"/><circle cx="72" cy="36" r="5" fill="${t('pink')}"/>`
  },
  sun: {
    thread: 'yellow',
    body: (a) => `<g ${a}><polygon points="${starPts(50, 50, 47, 33, 14)}" stroke-linejoin="round"/><circle cx="50" cy="50" r="34"/></g>`,
    extra: () => `<circle cx="50" cy="50" r="22" fill="none" stroke="${edge('yellow')}" stroke-width="1.6" stroke-dasharray="3 3"/>`
  },
  strawberry: {
    thread: 'cherry',
    body: (a) => `<path d="M50 24 C24 22 16 46 26 64 C34 80 46 90 50 90 C54 90 66 80 74 64 C84 46 76 22 50 24Z" ${a}/>`,
    extra: () => `<g fill="#FCE6B8">${[[40, 44], [58, 42], [50, 56], [38, 62], [62, 62], [50, 74], [44, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4"/>`).join('')}</g>
      <path d="M50 26 L34 18 L42 24 L36 12 L50 22 L64 12 L58 24 L66 18Z" fill="${t('leaf')}" stroke="${edge('leaf')}" stroke-width="1" stroke-linejoin="round"/>`
  },
  shooting: {
    thread: 'pink',
    body: (a) => `<polygon points="${starPts(66, 40, 30, 13)}" stroke-linejoin="round" ${a}/>`,
    before: () => `<g fill="none" stroke-linecap="round" stroke-width="9">
      <path d="M48 52 C34 64 20 76 6 88" stroke="${t('sky')}"/><path d="M44 44 C30 54 16 64 4 74" stroke="${t('lav')}"/><path d="M52 60 C40 72 28 84 18 96" stroke="${t('blush')}"/></g>`,
    extra: () => `<polygon points="${starPts(66, 40, 9, 4)}" fill="none" stroke="#FDE6EC" stroke-width="1.4" stroke-linejoin="round"/>`
  }
};

/**
 * An embroidered patch. type: heart | candy | letter | star | daisy | cherry | bow | butterfly | sun | strawberry | shooting
 * opts: { thread, text, cls }
 */
function embPatch(type, opts = {}) {
  const p = PATCHES[type];
  if (!p) return '';
  const th = opts.thread || p.thread;
  const stitch = THREADS[th][1];
  return `<svg class="embp embp--${type} ${opts.cls || ''}" viewBox="-6 -6 112 112" aria-hidden="true">
    <g filter="url(#emb-shadow)">
      ${p.before ? p.before(opts) : ''}
      ${p.body(`fill="${edge(th)}" stroke="${edge(th)}" stroke-width="7" stroke-linejoin="round"`)}
      ${p.body(`fill="${t(th)}"`)}
      ${p.body('fill="url(#puff)"')}
      <g transform="translate(50 50) scale(.86) translate(-50 -50)">${p.body(`fill="none" stroke="${stitch}" stroke-width="1.9" stroke-dasharray="4 3" stroke-linecap="round"`)}</g>
      ${p.extra ? p.extra(opts) : ''}
    </g>
  </svg>`;
}

module.exports = { THREADS, threadDefs, embLetter, embWord, embScript, embPatch, softWord };
