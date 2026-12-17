const { embPatch } = require('../embroidery');
const { esc, icon, sparkle, doily, sewButton, tape } = require('../helpers');

const TOPICS = ['Campaign', 'Design', 'Photography', 'Collaboration', 'Just saying hi'];

module.exports = function contact({ profile }) {
  return `
  <section class="contact tex-pink" id="contact" aria-labelledby="contact-title">
    <div class="lace lace--top" aria-hidden="true"></div>
    ${doily('contact__doily')}${embPatch('candy', { text: 'HI!', cls: 'contact__p1' })}${sewButton('denim', 'contact__btn contact__btn--a')}${sewButton('butter', 'contact__btn contact__btn--b')}
    <div class="wrap section">
      <p class="shead__folio"><span class="washi"><span class="shead__num">(06)</span><span class="shead__kicker">Contact</span></span></p>
      <h2 class="contact__title" id="contact-title" data-reveal="words">Let’s create something <em>meaningful</em></h2>

      <div class="contact__grid">
        <div class="contact__direct paper">
          ${tape('ging', 'paper__tape')}${embPatch('bow', { thread: 'rose', cls: 'contact__p2' })}
          <p class="label">Write to me</p>
          <div class="contact__email">
            <a href="mailto:${esc(profile.email)}" class="contact__mail" data-cursor="Email">${esc(profile.email)}</a>
            <button type="button" class="copy" data-copy="${esc(profile.email)}" aria-label="Copy email address">${icon('copy')}<span data-copy-label>Copy</span></button>
          </div>

          <ul class="contact__social">
            ${profile.socials
              .map(
                (s) => `
              <li><a href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ''} class="tag tag--row">
                <span class="contact__social-ico">${icon(s.icon)}</span>
                <span class="contact__social-name">${esc(s.label)}</span>
                <span class="mono">${esc(s.handle)}</span>
                ${icon('arrow-up-right', 'contact__social-arrow')}
              </a></li>`
              )
              .join('')}
          </ul>
          <p class="contact__avail">${sparkle()} ${esc(profile.availability)}</p>
        </div>

        <form class="form notebook" action="/api/contact" method="post" novalidate data-contact-form>
          <p class="label">Or send a note</p>
          <div class="field">
            <input id="f-name" name="name" type="text" autocomplete="name" placeholder=" " required minlength="2" maxlength="120">
            <label for="f-name">Your name</label>
            <p class="field__err" id="err-name" aria-live="polite"></p>
          </div>
          <div class="field">
            <input id="f-email" name="email" type="email" autocomplete="email" placeholder=" " required maxlength="200">
            <label for="f-email">Email address</label>
            <p class="field__err" id="err-email" aria-live="polite"></p>
          </div>
          <fieldset class="topics">
            <legend class="label">What’s it about?</legend>
            ${TOPICS.map((t, i) => `<label class="topic"><input type="radio" name="topic" value="${esc(t)}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}
          </fieldset>
          <div class="field">
            <textarea id="f-message" name="message" rows="4" placeholder=" " required minlength="10" maxlength="4000"></textarea>
            <label for="f-message">Tell me about your idea</label>
            <p class="field__err" id="err-message" aria-live="polite"></p>
          </div>
          <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
          <div class="form__foot">
            <button type="submit" class="btn btn--ink" data-magnetic>
              <span class="btn__label">Send message</span>${icon('send')}
            </button>
            <p class="form__status" role="status" aria-live="polite" data-form-status></p>
          </div>
        </form>
      </div>
    </div>
  </section>`;
};
