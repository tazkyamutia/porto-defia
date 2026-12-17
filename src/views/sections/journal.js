const { esc, img, icon, pad, sparkle, tape, sewButton } = require('../helpers');
const sectionHead = require('../components/sectionHead');
const { embPatch } = require('../embroidery');

module.exports = function journal({ journal: posts, profile }) {
  const [feature, ...rest] = posts;
  return `
  <section class="journal section tex-ging" id="journal" aria-labelledby="journal-title">
    <div class="wrap">
      ${sectionHead({
        num: '05',
        kicker: 'Creative Journal',
        id: 'journal-title',
        title: 'Notes from the <em>margins</em>',
        aside: 'Essays, visual experiments and small observations about how people talk to each other online.'
      })}

      <div class="journal__layout">
        <article class="jfeature paper">
          ${tape('stripe', 'jfeature__tape')}${embPatch('candy', { text: 'NEW', cls: 'jfeature__p' })}
          <a href="/journal/${esc(feature.slug)}" data-cursor="Read" class="jfeature__link">
            <figure class="jfeature__media"><div data-reveal="mask">${img(feature.image, { w: 1100, h: 800, alt: '', label: feature.title })}</div></figure>
            <p class="jmeta mono"><span class="jkind">${esc(feature.kind)}</span><span>${esc(feature.date)}</span><span>${esc(feature.read)} read</span></p>
            <h3 class="jfeature__title">${esc(feature.title)}</h3>
            <p class="jfeature__excerpt">${esc(feature.excerpt)}</p>
            <span class="link-u">Read the essay ${icon('arrow-right')}</span>
          </a>
        </article>

        <aside class="jside" aria-label="More journal entries">
          <div class="notebook jside__book">
          <p class="label jside__label">${sparkle()} Also in this issue</p>
          <ol class="jlist">
            ${rest
              .map(
                (a, i) => `
              <li class="jitem" data-reveal="fade">
                <a href="/journal/${esc(a.slug)}" data-cursor="Read">
                  <span class="jitem__num mono">${pad(i + 2)}</span>
                  <span class="jitem__text">
                    <span class="jmeta mono"><span class="jkind">${esc(a.kind)}</span><span>${esc(a.date)}</span></span>
                    <span class="jitem__title">${esc(a.title)}</span>
                    <span class="jitem__excerpt">${esc(a.excerpt)}</span>
                  </span>
                  <span class="jitem__thumb">${img(a.image, { w: 240, h: 300, alt: '', label: a.kind })}</span>
                </a>
              </li>`
              )
              .join('')}
          </ol>
          </div>

          <figure class="jnote hoop" data-reveal="fade">
            ${sewButton('butter', 'jnote__btn')}${embPatch('star', { cls: 'jnote__p' })}
            <p class="label">Visual experiment Nº 07</p>
            <div class="hoop__fabric"><p class="jnote__type" aria-hidden="true"><span>com</span><em>muni</em><span>cate</span></p>
            <figcaption>Breaking one word into three voices: the formal, the playful, the plain. ${esc(profile.firstName)}, sketchbook.</figcaption></div>
          </figure>
        </aside>
      </div>
    </div>
  </section>`;
};
