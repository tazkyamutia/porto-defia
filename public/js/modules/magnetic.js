/** Elements with [data-magnetic] lean toward the pointer and spring back. */
export function initMagnetic({ motion, fine }) {
  if (!motion || !fine) return;
  const { gsap } = window;

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const inner = el.querySelector('.btn__label, svg');
    const strength = parseFloat(el.dataset.magnetic) || 0.35;

    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.6, ease: 'power3.out' });
      if (inner) gsap.to(inner, { x: x * strength * 0.35, y: y * strength * 0.35, duration: 0.6, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
    });
  });
}
