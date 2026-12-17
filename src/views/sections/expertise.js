const { esc, imgSrc, level, pad, sparkle, binderClip } = require('../helpers');
const sectionHead = require('../components/sectionHead');
const { embPatch } = require('../embroidery');

module.exports = function expertise({ expertise: skills }) {
  const marquee = skills.map((s) => `<span>${esc(s.name)}</span>${sparkle()}`).join('');
  return `
  <section class="expertise tex-denim" id="expertise" aria-labelledby="expertise-title">
    <div class="lace lace--top" aria-hidden="true"></div>
    <div class="marquee mtape-band" aria-hidden="true"><div class="marquee__track" data-marquee>${marquee}${marquee}</div></div>

    <div class="wrap section expertise__wrap">
      ${embPatch('sun', { cls: 'expertise__p1' })}${embPatch('butterfly', { cls: 'expertise__p2 hide-sm' })}
      ${sectionHead({
        num: '02',
        kicker: 'Creative Expertise',
        id: 'expertise-title',
        tone: 'shead--light',
        title: 'Seven ways I <em>tell</em> a story',
        aside: 'Rated in buttons, not percentages, because nobody is 87% good at photography.'
      })}

      <ol class="skills" data-skills>
        ${skills
          .map(
            (s, i) => `
          <li class="skill" data-reveal="row" data-preview="${esc(imgSrc(s.image, 520, 640, s.name))}">
            <span class="skill__num mono">${pad(i + 1)}</span>
            <span class="skill__name">${esc(s.name)}</span>
            <span class="skill__note">${esc(s.note)}</span>
            ${level(s.level)}
          </li>`
          )
          .join('')}
      </ol>
    </div>
    <div class="skill-preview" aria-hidden="true">${binderClip('skill-preview__clip')}<div class="skill-preview__inner"><img alt="" width="260" height="320"></div></div>
  </section>`;
};
