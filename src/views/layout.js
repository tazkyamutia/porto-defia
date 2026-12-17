const { esc } = require('./helpers');
const nav = require('./components/nav');
const footer = require('./components/footer');
const intro = require('./components/intro');
const { threadDefs } = require('./embroidery');
const { profile } = require('../data/content');
const fs = require('fs');
const path = require('path');

// Changes whenever main.css changes, so browsers never keep an old stylesheet.
const cssVersion = () => {
  try { return Math.round(fs.statSync(path.join(__dirname, '../../public/css/main.css')).mtimeMs); } catch { return 1; }
};

/**
 * Page shell. Every page goes through here.
 * opts: { title, description, body, page, image }
 */
module.exports = function layout({ title, description, body, page = 'home', image = '' }) {
  const fullTitle = title ? `${title} · ${profile.firstName} ${profile.middleName}` : `${profile.firstName} ${profile.middleName} ${profile.lastName} · ${profile.role}`;
  const desc = description || profile.intro;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#F5F2EC">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:type" content="website">
  ${image ? `<meta property="og:image" content="${esc(image)}">` : ''}
  <link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400..900;1,400..900&family=Fredoka:wght@600;700&family=Chewy&family=Yellowtail&family=Lobster+Two:ital,wght@1,700&family=Geist+Mono:wght@400;500&display=swap">

  <link rel="stylesheet" href="/vendor/lenis/lenis.css">
  <link rel="stylesheet" href="/css/main.css?v=${cssVersion()}">

  <script>
    // Hide reveal targets only when JS + motion are available; failsafe un-hides after 3s.
    // Animations always play. When the OS asks for reduced motion they run in a calmer "gentle" mode.
    // ?motion=off turns them off for this tab (?motion=on brings them back).
    (function (d) {
      var q = new URLSearchParams(location.search).get('motion');
      try { if (q === 'off') sessionStorage.setItem('pf-motion', '0'); if (q === 'on') sessionStorage.removeItem('pf-motion'); } catch (e) {}
      var off = false; try { off = sessionStorage.getItem('pf-motion') === '0'; } catch (e) {}
      var reduce = off;
      window.__reduce = reduce;
      if (!off) d.documentElement.classList.add('motion-forced');
      if (!off && window.matchMedia('(prefers-reduced-motion: reduce)').matches) d.documentElement.classList.add('motion-gentle');
      d.documentElement.classList.add('js');
      // Opening scene: home page, first visit of the session, no deep link
      var visited = false; try { visited = !!sessionStorage.getItem('pf-visited'); } catch (e) {}
      if (!visited && location.pathname === '/' && !location.hash) d.documentElement.classList.add('show-intro');
      setTimeout(function () { if (!window.__ready) d.documentElement.classList.remove('show-intro'); }, 3000);
      if (!reduce) {
        d.documentElement.classList.add('anim');
        setTimeout(function () { if (!window.__ready) d.documentElement.classList.remove('anim'); }, 3000);
      }
    })(document);
  </script>
</head>
<body data-page="${esc(page)}">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="btn-shade" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".45" stop-color="#a9a9a9"/><stop offset=".6" stop-color="#eeeeee"/><stop offset="1" stop-color="#8a8a8a"/></linearGradient>
    <pattern id="pat-ging-pink" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#F4B8CB"/><rect width="4" height="8" fill="#C9356B" opacity=".55"/><rect width="8" height="4" fill="#C9356B" opacity=".55"/></pattern>
    <pattern id="pat-dots-orange" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#F07A2C"/><circle cx="2.5" cy="2.5" r="1.7" fill="#FFF3E6"/><circle cx="7" cy="7" r="1.7" fill="#FFF3E6"/></pattern>
    <pattern id="pat-check-yellow" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#FFF6D6"/><rect width="5" height="5" fill="#F4C534"/><rect x="5" y="5" width="5" height="5" fill="#F4C534"/></pattern>
    <pattern id="pat-ging-green" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#BFE3B0"/><rect width="4" height="8" fill="#3E9A48" opacity=".55"/><rect width="8" height="4" fill="#3E9A48" opacity=".55"/></pattern>
    <pattern id="pat-dots-purple" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#B07CC8"/><circle cx="4" cy="4" r="1.3" fill="#F3E8FA"/></pattern>
    <pattern id="pat-flower-sky" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#8FD0E6"/><g fill="#E9F7FC"><circle cx="5" cy="5" r="1.6"/><circle cx="7.4" cy="5" r="1.6"/><circle cx="6.2" cy="3" r="1.6"/><circle cx="6.2" cy="7" r="1.6"/></g><circle cx="6.2" cy="5" r=".9" fill="#F4C534"/></pattern>
    <pattern id="pat-leaf" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#B9DDA4"/><path d="M2 8 Q5 2 8 2 Q7 6 2 8Z" fill="#8FC17A"/></pattern>
    ${threadDefs()}
  </defs></svg>
  <a class="skip" href="#main">Skip to content</a>

  ${page === 'home' ? intro() : ''}

  <div class="curtain" aria-hidden="true">
    <div class="curtain__panel"></div>
    <div class="curtain__mark">
      <span class="curtain__name xstitch xstitch--peach">${esc(profile.firstName)} ${esc(profile.middleName)}</span>
    </div>
  </div>

  <div class="grain" aria-hidden="true"></div>

  ${nav(page)}

  <main id="main">
${body}
  </main>

  ${footer()}

  <script src="/vendor/gsap/gsap.min.js" defer></script>
  <script src="/vendor/gsap/ScrollTrigger.min.js" defer></script>
  <script src="/vendor/lenis/lenis.min.js" defer></script>
  <script src="/vendor/lucide/lucide.min.js" defer></script>
  <script src="/js/main.js" type="module"></script>
</body>
</html>`;
};
