const { esc } = require('../helpers');

/**
 * Hanging ID-card lanyard for the hero.
 * Patchwork strap (pink stripes · sage dots · cream hearts · blush stars) on a button hook,
 * a swivel clip, and a two-sided card in pink polka dots with a wavy sage border.
 * Behaviour (swing, drag, flip) lives in public/js/modules/lanyard.js.
 */

/** Scalloped (wavy-edged) rectangle path, bumps pointing outward. */
function scallop(W, H, inset, size) {
  const x0 = inset, y0 = inset, x1 = W - inset, y1 = H - inset;
  const nx = Math.max(2, Math.round((x1 - x0) / size));
  const ny = Math.max(2, Math.round((y1 - y0) / size));
  const sx = (x1 - x0) / nx, sy = (y1 - y0) / ny;
  const ax = (sx / 2).toFixed(2), ay = (sy / 2).toFixed(2), bx = (sx * 0.34).toFixed(2), by = (sy * 0.34).toFixed(2);
  let d = `M${x0} ${y0}`;
  for (let i = 0; i < nx; i++) d += ` a${ax} ${bx} 0 0 1 ${sx.toFixed(2)} 0`;
  for (let i = 0; i < ny; i++) d += ` a${by} ${ay} 0 0 1 0 ${sy.toFixed(2)}`;
  for (let i = 0; i < nx; i++) d += ` a${ax} ${bx} 0 0 1 ${(-sx).toFixed(2)} 0`;
  for (let i = 0; i < ny; i++) d += ` a${by} ${ay} 0 0 1 0 ${(-sy).toFixed(2)}`;
  return d + 'Z';
}

const W = 200, H = 280;
const OUTER = scallop(W, H, 7, 20);
const INNER = scallop(W, H, 15, 18);
const star = (x, y, s = 1, c = '#F2A9BB') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7 2-2.2 7-2 3 1.2 4.4 6.4 0 3.4-4.4 6.4-3 1.2-7-2-2-2.2Z" fill="${c}"/>`;

/** Card background shared by both faces. */
const cardBg = (id) => `
  <svg class="idc__bg" viewBox="0 0 ${W} ${H}" aria-hidden="true" preserveAspectRatio="none">
    <defs>
      <radialGradient id="${id}-pink" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#FFF6F8"/><stop offset=".55" stop-color="#FBDDE4"/><stop offset="1" stop-color="#F5BFCC"/></radialGradient>
      <pattern id="${id}-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r="2" fill="#EC9DB0" opacity=".75"/><circle cx="16" cy="17" r="2" fill="#EC9DB0" opacity=".75"/></pattern>
      <filter id="${id}-soft"><feDropShadow dx="0" dy="1" stdDeviation=".6" flood-color="#5F7A3A" flood-opacity=".35"/></filter>
    </defs>
    <path d="${OUTER}" fill="#B3CF86" stroke="#8FAE62" stroke-width="1.4"/>
    <path d="${INNER}" fill="url(#${id}-pink)" filter="url(#${id}-soft)"/>
    <path d="${INNER}" fill="url(#${id}-dots)"/>
    ${star(30, 40, 0.9)}${star(172, 232, 1.1)}${star(170, 52, 0.7, '#B3CF86')}${star(32, 246, 0.7, '#B3CF86')}
  </svg>`;

module.exports = function lanyard(profile, photo) {
  const first = esc(profile.firstName), full = `${esc(profile.firstName)} ${esc(profile.middleName)} ${esc(profile.lastName)}`;
  const major = esc(profile.majorEn || profile.major);
  const year = new Date().getFullYear();
  return `
  <div class="lny" data-lanyard>
    <canvas class="lny__rope" aria-hidden="true"></canvas>
    <div class="lny__body">
      <svg class="lny__clip" viewBox="0 0 24 34" aria-hidden="true">
        <defs><linearGradient id="lny-metal" x1="0" x2="1"><stop offset="0" stop-color="#8E959C"/><stop offset=".45" stop-color="#F4F6F8"/><stop offset="1" stop-color="#9AA1A8"/></linearGradient></defs>
        <rect x="5" y="0" width="14" height="9" rx="2.5" fill="url(#lny-metal)" stroke="#7D848B" stroke-width=".8"/>
        <rect x="10.5" y="8" width="3" height="6" fill="#A7AEB5"/>
        <path d="M12 13c-5 0-6.5 4-6.5 8.5S8 31 12 31s6.5-4 6.5-9.5S17 13 12 13z" fill="none" stroke="url(#lny-metal)" stroke-width="2.6"/>
        <path d="M12 13c-5 0-6.5 4-6.5 8.5S8 31 12 31s6.5-4 6.5-9.5S17 13 12 13z" fill="none" stroke="#7D848B" stroke-width=".6"/>
      </svg>
      <div class="lny__tilt">
        <div class="lny__card" role="button" tabindex="0" aria-pressed="false"
             aria-label="ID card of ${full}. Drag to swing it, click or press Enter to flip it.">
          <div class="idc__face idc__front">
            ${cardBg('idf')}
            <span class="idc__slot" aria-hidden="true"></span>
            <p class="idc__title">Creative Explorer</p>
            <figure class="idc__photo">
              <img src="${esc(photo)}" width="600" height="800" alt="Portrait of ${first}" draggable="false" loading="eager" decoding="async">
              <svg class="idc__bow" viewBox="0 0 60 36" aria-hidden="true"><path d="M30 18C20 6 6 4 6 14s14 10 24 4m0 0c10-12 24-10 24 0s-14 10-24 4m0 0-8 16m8-16 8 16" fill="none" stroke="#F3C64E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="18" r="3.6" fill="#F3C64E"/></svg>
            </figure>
            <p class="idc__name">${full}</p>
            <p class="idc__role">${major}</p>
          </div>
          <div class="idc__face idc__back" aria-hidden="true">
            ${cardBg('idb')}
            <span class="idc__slot"></span>
            <div class="idc__heart">
              <svg viewBox="0 0 120 108" aria-hidden="true"><path d="M60 104C24 80 4 60 6 34 8 14 24 4 40 6c9 1 16 6 20 14 4-8 11-13 20-14 16-2 32 8 34 28 2 26-18 46-54 70z" fill="#F8D5DD" stroke="#E3738D" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/></svg>
              <p><span class="idc__hello">hello!</span><span class="idc__year">${year}</span></p>
            </div>
            <p class="idc__uni">${esc(profile.university)}</p>
            <p class="idc__loc">${esc(profile.location)}</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;
};
