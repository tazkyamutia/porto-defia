const { esc, sparkle, icon, pad } = require('../helpers');
const { profile } = require('../../data/content');

const LINKS = [
  { label: 'Home', href: '/#top' },
  { label: 'About', href: '/#about' },
  { label: 'Works', href: '/#works' },
  { label: 'Experience', href: '/#experience' },
  // { label: 'Journal', href: '/#journal' }, // hidden for now, see pages/home.js
  { label: 'Contact', href: '/#contact' }
];

module.exports = function nav() {
  return `
  <header class="nav" data-nav>
    <a class="nav__brand" href="/" aria-label="${esc(profile.firstName)} ${esc(profile.middleName)}, home">
      <img class="nav__logo" src="/images/brand/logo-d.png" width="256" height="256" alt="" decoding="async">
    </a>
    <nav class="nav__primary" aria-label="Primary">
      <ul class="nav__links">
        ${LINKS.map((l, i) => `<li><a href="${l.href}" data-nav-link><span class="nav__num">${pad(i)}</span><span class="nav__label" data-label="${esc(l.label)}">${esc(l.label)}</span></a></li>`).join('')}
      </ul>
      <span class="nav__ind" aria-hidden="true"><i class="nav__ind-line"></i><svg class="nav__ind-star" viewBox="0 0 24 24"><path d="M12 1.5c.7 5.6 3.6 8.5 9.5 10.5-5.9 2-8.8 4.9-9.5 10.5-.7-5.6-3.6-8.5-9.5-10.5C8.4 10 11.3 7.1 12 1.5z"/></svg></span>
    </nav>
    <p class="nav__loc"><span class="nav__loc-dot" aria-hidden="true"></span>${icon('map-pin')}<span>${esc(profile.location)}</span></p>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="nav__toggle-text" data-open="Menu" data-close="Close">Menu</span>
      <span class="nav__toggle-lines" aria-hidden="true"><i></i><i></i></span>
    </button>
  </header>

  <div class="menu" id="menu" data-menu aria-hidden="true">
    <div class="menu__bg" aria-hidden="true"></div>
    <nav class="menu__inner" aria-label="Mobile">
      <ol class="menu__links">
        ${LINKS.map((l, i) => `<li><a href="${l.href}" data-nav-link tabindex="-1"><span class="menu__num">${pad(i)}</span><span class="menu__word">${esc(l.label)}</span></a></li>`).join('')}
      </ol>
      <div class="menu__foot">
        <a href="mailto:${esc(profile.email)}" tabindex="-1">${icon('mail')} ${esc(profile.email)}</a>
        <ul>
          ${profile.socials.filter((s) => !s.url.startsWith('mailto:')).map((s) => `<li><a href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ''} tabindex="-1">${esc(s.label)}</a></li>`).join('')}
        </ul>
      </div>
    </nav>
  </div>`;
};
