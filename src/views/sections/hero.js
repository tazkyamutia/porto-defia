const { esc, icon, sparkle } = require('../helpers');
const lanyard = require('../components/lanyard');
/* DEFIA in cross-stitch, like the accent words ("who", "Stories") — one thread colour per letter. */
const xWord = (word, start = 0) => {
  let n = start;
  return `<span class="xword">${[...word].map((c) => (c === ' ' ? '<span class="xgap"></span>' : `<span class="ch xch xch--${n++ % 5}">${esc(c)}</span>`)).join('')}</span>`;
};

/* Three small hand-cut details — the only decoration in the hero. */
const heart = (cls) => `<svg class="hx__deco ${cls}" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33C8 24 2 17 4 10c2-6 10-8 16-2 6-6 14-4 16 2 2 7-4 14-16 23z" fill="#D98B98"/><path d="M20 33C8 24 2 17 4 10c2-6 10-8 16-2 6-6 14-4 16 2 2 7-4 14-16 23z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="3 2.6" transform="translate(20 18) scale(.8) translate(-20 -18)"/></svg>`;
const flower = (cls) => `<svg class="hx__deco ${cls}" viewBox="0 0 40 40" aria-hidden="true"><g fill="#8FA66A">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="20" cy="10.5" rx="6" ry="8.5" transform="rotate(${r} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#F5F0E7"/><circle cx="20" cy="20" r="2.6" fill="#D96B5F"/></svg>`;

module.exports = function hero({ profile }) {
  const major = profile.majorEn || profile.major;
  return `
  <section class="hero hx" id="top" aria-labelledby="hero-name">
    <div class="hx__body wrap">
      <div class="hx__text">
        <h1 class="hx__name" id="hero-name">
          <span class="sr-only">${esc(profile.firstName)} ${esc(profile.middleName)} ${esc(profile.lastName)}</span>
          <span class="hx__first" aria-hidden="true" data-hero="name">${xWord(profile.firstName)}</span>
          <span class="hx__script hx__script--x" aria-hidden="true" data-hero="rest">${xWord(`${profile.middleName} ${profile.lastName}`, 1)}</span>
        </h1>
        <p class="hx__id" data-hero="rest">
          <span class="hx__id-k">${esc(major)}</span>
          <span class="hx__id-v">${esc(profile.university)}</span>
        </p>
        <p class="hx__headline" data-hero="fade">Ideas, <em>Stories</em> &amp; Visual Experiences</p>
        <p class="hx__intro" data-hero="fade">${esc(profile.intro)}</p>
        <div class="hx__actions" data-hero="fade">
          <a href="#works" class="btn btn--ink" data-magnetic data-scroll-to>
            <span class="btn__label">Explore My Work</span>${icon('arrow-down-right')}
          </a>
          <a href="#contact" class="link-u" data-scroll-to>Say hello</a>
        </div>
      </div>

      <div class="hx__photos">
        ${lanyard(profile, '/images/profile/defia-id.webp')}
        <p class="lny__hint" aria-hidden="true">drag or tap to flip ✦</p>
        ${sparkle('hx__deco hx__deco--star')}
        ${heart('hx__deco--heart')}
        ${flower('hx__deco--flower')}
      </div>
    </div>
  </section>`;
};
