const { esc, img, icon, pad, binderClip, tape } = require('../helpers');
const sectionHead = require('../components/sectionHead');
const { embPatch } = require('../embroidery');

const DIMS = { tall: [720, 960], wide: [1200, 800], square: [900, 900] };

/** One project tile — reused on the home grid. */
function workCard(p, i, categories) {
  const cat = categories.find((c) => c.key === p.category);
  const [w, h] = DIMS[p.size] || DIMS.square;
  return `
    <article class="work work--${p.size}" data-category="${esc(p.category)}" data-slot="${i % 4}" data-work>
      <a href="/works/${esc(p.slug)}" class="work__link" data-cursor="View" aria-label="${esc(p.title)}, view case study">
        <figure class="work__media print">
          ${i % 2 ? tape(['dots', 'stripe', 'pink', 'ging'][i % 4], 'work__tape') : binderClip('work__clip')}
          <div class="work__img" data-reveal="mask">${img(p.image, { w, h, alt: `${p.title} preview`, label: p.short })}</div>
          <span class="work__badge mono">${esc(cat ? cat.label : p.category)}</span>
        </figure>
        <div class="work__info note note--pinked">
          <p class="work__meta mono"><span>${pad(i + 1)}</span><span>${esc(p.discipline)}</span><span>${esc(p.year)}</span></p>
          <h3 class="work__title">${esc(p.title)}</h3>
          <p class="work__desc">${esc(p.description)}</p>
          <p class="work__tools"><span class="work__arrow">${icon('arrow-up-right')}</span></p>
        </div>
      </a>
    </article>`;
}

module.exports = function works({ projects, categories }) {
  const counts = Object.fromEntries(categories.map((c) => [c.key, projects.filter((p) => p.category === c.key).length]));
  const used = categories.filter((c) => counts[c.key] > 0);

  return `
  <section class="works section tex-mat" id="works" aria-labelledby="works-title">
    <div class="wrap works__wrap">
      ${embPatch('shooting', { cls: 'works__p1' })}${embPatch('strawberry', { cls: 'works__p2 hide-sm' })}
      ${sectionHead({
        num: '03',
        kicker: 'Selected Works · 2024 to 2025',
        id: 'works-title',
        title: 'Selected <em>works</em>',
        aside: `${projects.length} projects across campaigns, design, photography and words. Click any piece for the full story.`
      })}

      <div class="filters" role="toolbar" aria-label="Filter projects by category" data-filters>
        <button type="button" class="filter tag is-active" data-filter="all" aria-pressed="true">All<sup>${pad(projects.length)}</sup></button>
        ${used.map((c) => `<button type="button" class="filter tag" data-filter="${esc(c.key)}" aria-pressed="false">${esc(c.label)}<sup>${pad(counts[c.key])}</sup></button>`).join('')}
      </div>
      <p class="sr-only" aria-live="polite" data-filter-status></p>

      <div class="works__grid" data-works-grid>
        ${projects.map((p, i) => workCard(p, i, categories)).join('')}
      </div>
    </div>
  </section>`;
};

module.exports.workCard = workCard;
