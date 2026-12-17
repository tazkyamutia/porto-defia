/** Hero entrance: a quiet fade + slide-up for the text, polaroids settle in; polaroids then float via CSS. */
export function initHero({ motion }) {
  const hero = document.querySelector('.hero');
  if (!hero || !motion) return;
  const { gsap } = window;

  const q = (s) => hero.querySelectorAll(s);
  gsap.set(q('[data-hero]'), { opacity: 1 });

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(q('.hx__first .ch'), { opacity: 0, y: 36, duration: 1, stagger: 0.07, clearProps: 'transform' }, 0.1)
    .from(q('[data-hero="rest"]'), { opacity: 0, y: 24, duration: 0.9, stagger: 0.08, clearProps: 'transform' }, 0.45)
    .from(q('[data-hero="fade"]'), { opacity: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.6)
    .from(q('[data-hero="snap"]'), { opacity: 0, y: -60, duration: 1.4, ease: 'elastic.out(1, 0.6)' }, 0.35)
    .from(q('.hx__deco'), { opacity: 0, scale: 0.6, duration: 0.8, stagger: 0.08 }, 1);

}
