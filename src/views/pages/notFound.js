const { icon, sparkle } = require('../helpers');

module.exports = function notFound() {
  return `
  <section class="nf wrap">
    <p class="label">${sparkle()} Error 404</p>
    <h1 class="nf__title">Lost the <em>plot</em></h1>
    <p>This page isn’t part of the story yet.</p>
    <a href="/" class="btn btn--ink" data-magnetic><span class="btn__label">Back to the start</span>${icon('arrow-left')}</a>
  </section>`;
};
