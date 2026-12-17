/**
 * Scroll-triggered reveals, driven by data attributes:
 *   data-reveal="words"   — text rises word by word (keeps <em> styling)
 *   data-reveal="fade"    — fades up
 *   data-reveal="stagger" — children fade up in sequence
 *   data-reveal="row"     — list rows, batched
 *   data-reveal="mask"    — image wipes in from the bottom
 *   data-parallax="n"     — element drifts n% across its scroll range
 */
export function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.classList.contains('w')) {
        walk(child);
      }
    });
  };
  walk(el);
  return el.querySelectorAll('.w > span');
}

export function initReveals({ motion }) {
  if (!motion) return;
  const { gsap, ScrollTrigger } = window;
  // Play once, but never use `once: true`: a once-trigger that is already passed when the page opens
  // scrolled down (reload mid-page, #anchor link) kills itself during setup and throws, which used to
  // stop every reveal after it from being created.
  const st = (trigger, start = 'top 86%') => ({ trigger, start, toggleActions: 'play none none none' });

  document.querySelectorAll('[data-reveal="words"]').forEach((el) => {
    const words = splitWords(el);
    gsap.set(el, { opacity: 1 });
    gsap.from(words, { yPercent: 115, duration: 1.15, ease: 'expo.out', stagger: 0.035, scrollTrigger: st(el, 'top 90%') });
  });

  document.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
    gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: st(el) });
  });

  document.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
    gsap.fromTo(el.children, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: st(el) });
  });

  // Rows start hidden inline (not via the .anim class) and keep opacity:1 when done, so a late
  // removal of .anim can never hide them again.
  gsap.set('[data-reveal="row"]', { opacity: 0 });
  ScrollTrigger.batch('[data-reveal="row"]', {
    start: 'top 92%',
    onEnter: (rows) => {
      const fresh = rows.filter((r) => !r.dataset.shown);
      fresh.forEach((r) => (r.dataset.shown = '1'));
      if (fresh.length) gsap.fromTo(fresh, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.07, clearProps: 'transform' });
    }
  });

  document.querySelectorAll('[data-reveal="mask"]').forEach((el) => {
    const img = el.querySelector('img');
    gsap.timeline({ scrollTrigger: st(el, 'top 88%') })
      .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', immediateRender: true })
      .from(img, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0);
  });

  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const n = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(el, { yPercent: -n }, { yPercent: n, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Footer wordmark rises into place
  const mark = document.querySelector('.footer__mark');
  if (mark) gsap.from(mark, { yPercent: 45, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}
