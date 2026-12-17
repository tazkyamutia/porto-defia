const { esc } = require('../helpers');

/**
 * Section opener: folio number + kicker on a washi-tape label, oversized title, optional aside.
 * `title` may contain <em> (rendered as cross-stitch script); it is trusted, authored in code.
 */
module.exports = function sectionHead({ num, kicker, title, aside = '', id = '', tone = '' }) {
  return `
    <header class="shead ${tone}">
      <p class="shead__folio"><span class="washi"><span class="shead__num">(${esc(num)})</span><span class="shead__kicker">${esc(kicker)}</span></span></p>
      <h2 class="shead__title" ${id ? `id="${id}"` : ''} data-reveal="words">${title}</h2>
      ${aside ? `<p class="shead__aside" data-reveal="fade">${aside}</p>` : ''}
    </header>`;
};
