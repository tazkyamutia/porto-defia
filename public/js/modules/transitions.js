/**
 * Page transitions with a burgundy curtain.
 * - First visit in a session: a short name reveal.
 * - Internal navigation: curtain wipes up, page loads, curtain lifts.
 * Returns a promise that resolves when the page is uncovered.
 */
import { initIntro } from './intro.js';

const KEY = 'pf-visited';

export function initTransitions(ctx) {
  const curtain = document.querySelector('.curtain');
  const panel = curtain?.querySelector('.curtain__panel');
  const mark = curtain?.querySelector('.curtain__name');

  bindLinks(ctx, curtain, panel, mark);

  // Restore from back/forward cache with the curtain open.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && ctx.motion) {
      window.gsap.set(panel, { scaleY: 0 });
      window.gsap.set(curtain.querySelector('.curtain__mark'), { opacity: 0 });
      curtain.classList.remove('is-active');
    }
  });

  // The opening scene replaces the curtain on a first visit to the home page.
  const intro = initIntro(ctx);
  try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* private mode */ }
  if (intro) {
    if (ctx.motion && curtain) {
      window.gsap.set(panel, { scaleY: 0 });
      window.gsap.set(curtain.querySelector('.curtain__mark'), { opacity: 0 });
    }
    return intro;
  }

  if (!ctx.motion || !curtain) return Promise.resolve();

  const { gsap } = window;
  const first = false; // first-visit name reveal now lives in the intro scene
  ctx.lenis?.stop();

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        curtain.classList.remove('is-active');
        ctx.lenis?.start();
      }
    });
    gsap.set(panel, { scaleY: 1, transformOrigin: 'top' });
    if (first) {
      tl.from(mark, { yPercent: 110, duration: 0.9, ease: 'expo.out' })
        .to(mark, { yPercent: -110, duration: 0.6, ease: 'expo.in', delay: 0.35 });
    } else {
      gsap.set(mark, { yPercent: 110 });
    }
    tl.to(panel, { scaleY: 0, duration: 0.9, ease: 'expo.inOut' }, first ? '-=0.15' : 0.05)
      .add(resolve, '-=0.55');
  });
}

function isInternal(a) {
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname.startsWith('/api') || url.pathname.startsWith('/ph')) return false;
  return true;
}

function bindLinks(ctx, curtain, panel, mark) {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!isInternal(a)) return;
    const url = new URL(a.href, location.href);

    // Same-page anchors are handled by the nav module (smooth scroll).
    if (url.pathname === location.pathname && url.hash) return;
    if (url.href === location.href) { e.preventDefault(); return; }

    e.preventDefault();
    if (!ctx.motion || !curtain) { location.href = url.href; return; }

    const { gsap } = window;
    curtain.classList.add('is-active');
    ctx.lenis?.stop();
    gsap.set(curtain.querySelector('.curtain__mark'), { opacity: 1 });
    gsap.set(mark, { yPercent: 110 });
    gsap.timeline({ onComplete: () => { location.href = url.href; } })
      .fromTo(panel, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: 0.75, ease: 'expo.inOut' })
      .to(mark, { yPercent: 0, duration: 0.5, ease: 'expo.out' }, '-=0.25');
  });
}
