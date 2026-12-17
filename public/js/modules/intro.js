/**
 * Opening scene: stitched loader → scrapbook on the sewing table → cover opens → zoom into the page.
 * Returns a promise that resolves once the site is revealed, or null when the intro is not shown.
 */
export function initIntro(ctx) {
  const root = document.documentElement;
  const el = document.querySelector('[data-intro]');
  if (!el || !root.classList.contains('show-intro')) {
    el?.remove();
    return null;
  }

  // The book always opens onto the top of the site, not a restored scroll position.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  ctx.lenis?.scrollTo?.(0, { immediate: true });

  const { gsap } = window;
  const animated = ctx.motion && !!gsap;
  const $ = (s) => el.querySelector(s);
  const fill = $('[data-intro-fill]');
  const count = $('[data-intro-count]');
  const segs = fill ? [...fill.querySelectorAll('.pbar__seg')] : [];
  // light up one pink block for every 10%
  const paint = (p) => { segs.forEach((s, i) => s.classList.toggle('is-on', p >= i * 10 + 5)); count.textContent = Math.round(p); };
  const book = $('[data-intro-book]');
  const cover = $('[data-intro-cover]');
  const openBtn = $('[data-intro-open]');
  const blocked = [document.querySelector('.nav'), document.getElementById('main'), document.querySelector('.footer'), document.querySelector('.skip')].filter(Boolean);

  blocked.forEach((b) => (b.inert = true));
  root.classList.add('intro-lock');
  ctx.lenis?.stop();
  window.scrollTo(0, 0);

  const pageReady = Promise.all([
    document.readyState === 'complete' ? null : new Promise((r) => window.addEventListener('load', r, { once: true })),
    document.fonts?.ready
  ]);

  return new Promise((resolve) => {
    let opened = false;

    let finish = () => {
      el.remove();
      blocked.forEach((b) => (b.inert = false));
      root.classList.remove('show-intro', 'intro-lock');
      ctx.lenis?.start();
      resolve();
    };

    // 1 — stitch loader
    const loading = animated
      ? new Promise((done) => {
          const state = { p: 0 };
          const tween = gsap.to(state, {
            p: 86, duration: 1.3, ease: 'power2.out',
            onUpdate: () => paint(state.p)
          });
          Promise.all([pageReady, tween.then()]).then(() =>
            gsap.to(state, {
              p: 100, duration: 0.4, ease: 'power1.inOut',
              onUpdate: () => paint(state.p),
              onComplete: done
            })
          );
        })
      : pageReady;

    // 2 — the book lands on the table
    loading.then(() => {
      el.classList.add('is-ready');
      if (animated) {
        gsap.timeline()
          .from(book, { y: 120, rotate: -10, scale: 0.85, opacity: 0, duration: 1.3, ease: 'expo.out' })
          .from(openBtn, { y: -30, opacity: 0, duration: 0.8, ease: 'back.out(2.5)' }, 0.7)
          .from('.intro__hint', { opacity: 0, duration: 0.6 }, 0.9);
      }
      requestAnimationFrame(() => openBtn.focus({ preventScroll: true }));
    });

    // 3 — open the cover, zoom into the first page
    const open = () => {
      if (opened || !el.classList.contains('is-ready')) return;
      opened = true;
      if (!animated) {
        if (gsap) gsap.to(el, { opacity: 0, duration: 0.35, onComplete: finish });
        else finish();
        return;
      }
      gsap.timeline({ onComplete: finish })
        .to(openBtn, { y: 80, rotate: 40, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .to('.intro__hint', { opacity: 0, duration: 0.3 }, 0)
        .to(book, { x: () => (window.innerWidth < 700 ? 0 : book.offsetWidth * 0.5), duration: 1.2, ease: 'power3.inOut' }, 0.25)
        .to(cover, { rotateY: -168, duration: 1.3, ease: 'power3.inOut' }, 0.25)
        .to(book, { scale: 4.2, x: () => (window.innerWidth < 700 ? 0 : book.offsetWidth * 0.5), y: () => book.offsetHeight * 0.06, duration: 1.1, ease: 'expo.in' }, 1.45)
        .to(el, { opacity: 0, duration: 0.5, ease: 'power1.in' }, 2.05);
    };

    openBtn.addEventListener('click', open);
    cover.addEventListener('click', open);
    // Enter / Space / Escape open the book wherever focus happens to be.
    const onKey = (e) => {
      if (!['Enter', ' ', 'Escape'].includes(e.key)) return;
      if (e.target === openBtn && e.key !== 'Escape') return; // the button's own click handles it
      e.preventDefault();
      open();
    };
    document.addEventListener('keydown', onKey);
    const done = finish;
    finish = () => { document.removeEventListener('keydown', onKey); done(); };
  });
}
