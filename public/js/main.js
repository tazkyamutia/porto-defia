/**
 * Entry point. Each module owns one behaviour and receives a shared context:
 *   { motion: boolean, lenis: Lenis|null, fine: boolean }
 */
import { initScroll } from './modules/scroll.js';
import { initTransitions } from './modules/transitions.js';
import { initNav } from './modules/nav.js';
import { initMagnetic } from './modules/magnetic.js';
import { initHero } from './modules/hero.js';
import { initLanyard } from './modules/lanyard.js';
import { initReveals } from './modules/reveal.js';
import { initSkills } from './modules/skills.js';
import { initWorks } from './modules/works.js';
import { initTimeline } from './modules/timeline.js';
import { initContact } from './modules/contact.js';
import { initExtras } from './modules/extras.js';

const root = document.documentElement;
// Set in <head>: honours prefers-reduced-motion unless overridden with ?motion=on
const reduce = window.__reduce ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = !reduce && !!window.gsap && !!window.ScrollTrigger;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!motion) root.classList.remove('anim');
if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.5 } });
if (motion) window.gsap.registerPlugin(window.ScrollTrigger);

const ctx = { motion, fine, lenis: null };
// Run one feature; if it fails, log it and keep going so the rest of the page still works.
const safe = (fn) => { try { fn(ctx); } catch (err) { console.error(err); } };
ctx.lenis = initScroll(ctx);

safe(initNav);
safe(initMagnetic);
safe(initSkills);
safe(initWorks);
safe(initTimeline);
safe(initContact);
safe(initExtras);

// Reveal everything once the curtain lifts.
initTransitions(ctx).then(() => {
  safe(initHero);
  safe(initLanyard);
  safe(initReveals);
  window.__ready = true;
  if (motion) {
    root.classList.remove('anim');
    document.fonts?.ready.then(() => window.ScrollTrigger.refresh());
  }
});
window.__ready = true; // modules loaded — cancel the CSS failsafe
