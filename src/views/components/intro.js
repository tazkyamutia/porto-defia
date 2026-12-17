const { esc, img, icon, sparkle, shapeButton, ransom, pearl, metalStar } = require('../helpers');
const { profile } = require('../../data/content');

/**
 * Opening scene (home page, first visit per session):
 * a stitched loader, then a kraft-paper spiral scrapbook lying on a strawberry-print sheet.
 * Opening the cover zooms into the first page and reveals the site.
 * Hidden unless <html> has .show-intro (set in <head>), so it never flashes for returning visitors.
 */
module.exports = function intro() {
  const year = String(new Date().getFullYear());
  // pearls & tiny metal stars sprinkled on the cover (x%, y%)
  const pearls = [[9, 6], [88, 5], [95, 30], [6, 55], [94, 62], [10, 93], [86, 90], [52, 47], [30, 5]];
  const stars = [[16, 4], [64, 4], [93, 18], [4, 40], [90, 50], [45, 93], [8, 80], [78, 95]];

  return `
  <div class="intro" data-intro role="dialog" aria-modal="true" aria-labelledby="intro-title">
    <div class="intro__loader" data-intro-loader aria-live="polite">
      <div class="pbar" data-intro-fill aria-hidden="true">${'<i class="pbar__seg"></i>'.repeat(10)}</div>
      <p class="pbar__label">loading <span data-intro-count>0</span>%</p>
    </div>

    <div class="intro__stage" data-intro-stage>
      <div class="intro__book" data-intro-book>
        <div class="intro__pages" aria-hidden="true"></div>

        <div class="intro__inside notebook" aria-hidden="true">
          <p class="intro__hello xstitch">Hello!</p>
          <p class="intro__welcome">Welcome to my sewing table of ideas: stories, visuals &amp; words, stitched together.</p>
          ${sparkle('intro__inside-spark')}
        </div>

        <div class="intro__cover" data-intro-cover>
          <div class="intro__cover-front kraft">
            <img class="intro__sticker" src="/images/profile/defia-sticker.webp" width="289" height="324" alt="${esc(profile.firstName)}, sticker photo" fetchpriority="high" decoding="async" draggable="false">

            ${shapeButton('round', 'ging-pink', 'cv cv--tl')}
            ${shapeButton('flower', '#C9453F', 'cv cv--tc', 2)}
            ${shapeButton('round', '#B9DDA4', 'cv cv--tr')}
            ${shapeButton('round', 'leaf-green', 'cv cv--ml')}
            ${shapeButton('round', '#4B4F9E', 'cv cv--mr')}
            ${shapeButton('heart', '#B8423C', 'cv cv--bl', 0)}
            ${shapeButton('star', '#F2DC6B', 'cv cv--br')}

            <h2 class="intro__title" id="intro-title">${ransom('PORTOFOLIO')}</h2>
            <p class="intro__by">${ransom(profile.firstName.toLowerCase() + ' ' + profile.middleName.toLowerCase(), 'ransom--sm')}</p>

            <div class="intro__patch" aria-label="${year}"><span aria-hidden="true">${esc(year)}</span></div>

            ${pearls.map(([x, y]) => pearl('', ).replace('class="pearl ', `style="left:${x}%;top:${y}%" class="pearl `)).join('')}
            ${stars.map(([x, y], i) => metalStar(`cover-star cover-star--${i % 3}`).replace('<svg ', `<svg style="left:${x}%;top:${y}%" `)).join('')}
          </div>
          <div class="intro__cover-back kraft" aria-hidden="true"></div>
        </div>
        <div class="intro__spiral" aria-hidden="true"></div>

        <button type="button" class="intro__open" data-intro-open>
          <span>Open</span>${icon('arrow-right')}
        </button>
      </div>
      <p class="intro__hint mono" aria-hidden="true">tap the tag to open ✦</p>
    </div>
  </div>`;
};
