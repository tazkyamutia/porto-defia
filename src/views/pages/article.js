const { esc, img, icon, sparkle } = require('../helpers');

module.exports = function article(a, next) {
  return `
  <article class="post wrap" aria-labelledby="post-title">
    <a href="/#journal" class="back mono" data-back>${icon('arrow-left')} Journal</a>
    <header class="post__head">
      <p class="jmeta mono"><span class="jkind">${esc(a.kind)}</span><span>${esc(a.date)}</span><span>${esc(a.read)} read</span></p>
      <h1 class="post__title" id="post-title" data-reveal="words">${esc(a.title)}</h1>
      <p class="post__excerpt" data-reveal="fade">${esc(a.excerpt)}</p>
    </header>
    <figure class="post__img" data-reveal="mask">${img(a.image, { w: 1400, h: 800, alt: '', label: a.title, eager: true })}</figure>
    <div class="post__body">
      ${a.body.map((p, i) => `<p${i === 0 ? ' class="dropcap"' : ''} data-reveal="fade">${esc(p)}</p>`).join('')}
      <p class="post__end" aria-hidden="true">${sparkle()}</p>
    </div>
    <nav class="post__next" aria-label="Next entry">
      <a href="/journal/${esc(next.slug)}" data-cursor="Read">
        <span class="label">Next in the journal</span>
        <span class="post__next-title">${esc(next.title)} ${icon('arrow-right')}</span>
      </a>
    </nav>
  </article>`;
};
