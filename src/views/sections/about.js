const { esc, img, sparkle, sewButton, doily, tape, toolLogo } = require('../helpers');
const sectionHead = require('../components/sectionHead');
const { embPatch } = require('../embroidery');

module.exports = function about({ profile }) {
  const [first, ...rest] = profile.bio;
  const edu = profile.education[0];
  return `
  <section class="about section tex-linen" id="about" aria-labelledby="about-title">
    <div class="wrap">
      ${sectionHead({ num: '01', kicker: 'About · Profile', id: 'about-title', title: 'A communicator <em>who</em> designs, writes &amp; shoots' })}

      <div class="about__grid">
        <div class="about__photos">
          ${doily('about__doily')}
          <figure class="about__frame" data-parallax="-6">
            <div class="frame">${img(profile.portrait, { w: 640, h: 760, alt: `Portrait of ${profile.firstName} ${profile.middleName}`, label: 'portrait 1' })}</div>
          </figure>
          <figure class="polaroid polaroid--b" data-parallax="10">
            ${tape('pink', 'polaroid__tape')}
            ${img(profile.portraitAlt, { w: 560, h: 640, alt: `${profile.firstName} standing by an old wooden door`, label: 'portrait 2' })}
            <figcaption>out &amp; about</figcaption>
          </figure>
          <span class="mtape about__mtape" aria-hidden="true"></span>
          ${embPatch('bow', { cls: 'about__p1' })}
          ${sewButton('pink', 'about__btn about__btn--a')}${sewButton('brown', 'about__btn about__btn--b')}${sewButton('mint', 'about__btn about__btn--c')}
        </div>

        <div class="about__text">
          <div class="hoop" data-reveal="fade">
            ${embPatch('daisy', { cls: 'about__p2' })}
            <div class="hoop__fabric">
              <p class="hoop__hi xstitch" aria-hidden="true">Hi!</p>
              <p class="hoop__text">${esc(first)}</p>
            </div>
          </div>

          <div class="notebook about__notebook" data-reveal="fade">
            <div class="notebook__block">
              <p class="sticker sticker--butter">Education</p>
              <p class="notebook__strong">${esc(edu.place)}</p>
              <p>${esc(edu.title)} · ${esc(edu.years)}</p>
              ${edu.note ? `<p>${esc(edu.note)}</p>` : ''}
            </div>
            <div class="notebook__block">
              <p class="sticker sticker--pink">About me</p>
              ${rest.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>
            <dl class="facts">
              <div><dt>Currently</dt><dd>${esc(profile.availability)}</dd></div>
              <div><dt>Languages</dt><dd>${esc(profile.languages.join(' · '))}</dd></div>
              <div class="facts__tools"><dt>Tools</dt><dd><ul class="tool-logos">${profile.tools.map((t) => { const name = t.split(' (')[0]; return `<li title="${esc(t)}">${toolLogo(name)}<span>${esc(name)}</span></li>`; }).join('')}</ul></dd></div>
            </dl>
            <div class="notebook__block">
              <p class="sticker sticker--butter">Soft skills</p>
              <ul class="interests__list">${profile.softSkills.map((i) => `<li>${sparkle('interests__sep')}${esc(i)}</li>`).join('')}</ul>
            </div>
            <div class="notebook__block">
              <p class="sticker sticker--mint">Interests</p>
              <ul class="interests__list">${profile.interests.map((i) => `<li>${sparkle('interests__sep')}${esc(i)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>`;
};
