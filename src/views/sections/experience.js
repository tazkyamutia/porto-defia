const { esc, img } = require('../helpers');
const sectionHead = require('../components/sectionHead');
const { embPatch } = require('../embroidery');

module.exports = function experience({ experience: items }) {
  return `
  <section class="experience section tex-dots" id="experience" aria-labelledby="experience-title">
    <div class="wrap experience__grid">
      <div class="experience__head"><div class="paper experience__paper">
        ${embPatch('butterfly', { cls: 'experience__p' })}
        ${sectionHead({
          num: '04',
          kicker: 'Volunteering & Coursework',
          id: 'experience-title',
          title: 'Where I’ve <em>practised</em>',
          aside: 'Volunteering with Kitabisa, plus hands-on coursework at Universitas Al Azhar Indonesia: copy, web design and advertising photography.'
        })}
      </div></div>

      <ol class="timeline notebook" data-timeline>
        <span class="timeline__rail" aria-hidden="true"><span class="timeline__fill" data-timeline-fill></span></span>
        ${items
          .map(
            (e, i) => `
          <li class="tl" data-tl>
            <span class="tl__dot" aria-hidden="true"></span>
            <p class="tl__year" aria-hidden="true">${i === 0 || items[i - 1].year !== e.year ? esc(e.year) : ''}</p>
            <div class="tl__body">
              <p class="tl__meta mono"><span>${esc(e.period)}</span><span class="tl__type sticker sticker--pink">${esc(e.type)}</span></p>
              <h3 class="tl__title">${esc(e.title)}</h3>
              <p class="tl__org"><em>${esc(e.org)}</em></p>
              <p class="tl__text">${esc(e.text)}</p>${
                e.photos && e.photos.length
                  ? `<div class="tl__photos">${e.photos.map((p) => `<figure class="tl__photo${p.w > p.h ? ' is-wide' : ''}">${img(p.src, { w: p.w, h: p.h, alt: p.alt })}</figure>`).join('')}</div>`
                  : ''
              }
            </div>
          </li>`
          )
          .join('')}
      </ol>
    </div>
  </section>`;
};
