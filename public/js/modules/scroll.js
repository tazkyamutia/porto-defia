/** Lenis smooth scrolling, synced with GSAP's ticker and ScrollTrigger. */
export function initScroll({ motion }) {
  if (!motion || !window.Lenis) return null;
  const { gsap, ScrollTrigger } = window;

  const lenis = new window.Lenis({ lerp: 0.095, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/** Scroll to an element or y position, with or without Lenis. */
export function scrollToTarget(ctx, target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (ctx.lenis) {
    ctx.lenis.scrollTo(el ?? 0, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts });
  } else if (el) {
    el.scrollIntoView({ behavior: ctx.motion ? 'smooth' : 'auto' });
  } else {
    window.scrollTo({ top: 0, behavior: ctx.motion ? 'smooth' : 'auto' });
  }
  if (el && el.id) history.replaceState(null, '', `#${el.id}`);
}
