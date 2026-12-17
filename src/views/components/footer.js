const { esc, icon } = require('../helpers');
const { profile } = require('../../data/content');

module.exports = function footer() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer tex-denim-dark">
    <div class="lace lace--top lace--cream" aria-hidden="true"></div>
    <div class="footer__top wrap">
      <p class="footer__clock"><span class="label">Local time</span> <time data-clock>--:--</time> GMT+7</p>
      <ul class="footer__social">
        ${profile.socials.map((s) => `<li><a href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(s.label)} ${icon('arrow-up-right')}</a></li>`).join('')}
      </ul>
      <button class="footer__top-btn" type="button" data-to-top data-magnetic>${icon('arrow-up')}<span>Back to top</span></button>
    </div>
    <div class="footer__base wrap">
      <span>© ${year} ${esc(profile.firstName)} ${esc(profile.middleName)} ${esc(profile.lastName)}</span>
      <span>${esc(profile.university)}</span>
    </div>
  </footer>`;
};
