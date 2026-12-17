const { esc, img, icon, pad, sparkle, binderClip } = require('../helpers');

module.exports = function project(p, next, index, { categories }) {
  const cat = categories.find((c) => c.key === p.category);
  return `
  <article class="case" aria-labelledby="case-title">
    <header class="case__head wrap">
      <a href="/#works" class="back mono" data-back>${icon('arrow-left')} All works</a>
      <p class="shead__folio"><span class="shead__num">(${pad(index + 1)})</span><span class="shead__kicker">${esc(cat ? cat.label : p.category)} · ${esc(p.discipline)}</span></p>
      <h1 class="case__title" id="case-title" data-reveal="words">${esc(p.title)}</h1>
      <p class="case__lede" data-reveal="fade">${esc(p.description)}</p>

      <dl class="case__meta" data-reveal="stagger">
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Discipline</dt><dd>${esc(p.discipline)}</dd></div>
        <div><dt>Tools</dt><dd>${p.tools.map(esc).join(', ')}</dd></div>
      </dl>
    </header>

    <figure class="case__hero${p.fit === 'full' ? ' is-full' : ''}">
      ${binderClip()}
      <div class="case__hero-img" data-reveal="mask">
        <div data-parallax="12">${img(p.image, { w: 1800, h: 1100, alt: `${p.title}, key visual`, label: p.short, eager: true })}</div>
      </div>
    </figure>

    <div class="wrap case__body">
      <section class="case__block" aria-labelledby="bg-h">
        <p class="case__letter mono" aria-hidden="true">A</p>
        <h2 id="bg-h" class="case__h">Background</h2>
        <p class="case__p dropcap" data-reveal="fade">${esc(p.background)}</p>
      </section>

      <section class="case__block case__block--concept" aria-labelledby="concept-h">
        <p class="case__letter mono" aria-hidden="true">B</p>
        <h2 id="concept-h" class="case__h">Creative concept</h2>
        <p class="case__quote" data-reveal="words">${esc(p.concept)}</p>
      </section>

      ${p.gallery[0] ? `<figure class="case__inset${p.fit === 'full' ? ' is-full' : ''}" data-reveal="mask">${img(p.gallery[0], { w: 1200, h: 900, alt: `${p.title}, supporting visual`, label: `${p.short} 2` })}</figure>` : ''}

      <section class="case__block case__block--wide" aria-labelledby="process-h">
        <p class="case__letter mono" aria-hidden="true">C</p>
        <h2 id="process-h" class="case__h">Design process</h2>
        <ol class="process">
          ${p.process.map((s, i) => `<li data-reveal="fade"><span class="process__n">${pad(i + 1)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}
        </ol>
      </section>

      <section class="case__block case__block--wide case__results tex-denim" aria-labelledby="results-h">
        <p class="case__letter mono" aria-hidden="true">D</p>
        <h2 id="results-h" class="case__h">Final results</h2>
        <ul class="results">
          ${p.results.map((r) => `<li data-reveal="fade"><span class="results__v">${esc(r.value)}</span><span class="results__l">${esc(r.label)}</span></li>`).join('')}
        </ul>
      </section>

      ${
        p.gallery.length > 1
          ? `<section class="case__gallery" aria-label="Additional images">
        ${p.gallery
          .slice(1)
          .map((g, i) => `<figure data-reveal="mask">${img(g, { w: 900, h: i % 2 ? 1100 : 900, alt: `${p.title}, image ${i + 3}`, label: `${p.short} ${i + 3}` })}</figure>`)
          .join('')}
      </section>`
          : ''
      }
    </div>

    <nav class="next" aria-label="Next project">
      <a href="/works/${esc(next.slug)}" class="next__link wrap" data-cursor="Next">
        <span class="label">${sparkle()} Next project</span>
        <span class="next__title">${esc(next.title)}</span>
        <span class="next__img" aria-hidden="true">${img(next.image, { w: 480, h: 600, label: next.short })}</span>
      </a>
    </nav>
  </article>`;
};
