/** Custom cursor (desktop, fine pointers only). `data-cursor="Label"` shows a label bubble. */
export function initCursor({ motion, fine }) {
  const cursor = document.querySelector('.cursor');
  if (!cursor || !motion || !fine) return;
  const { gsap } = window;

  document.documentElement.classList.add('has-cursor');
  const dot = cursor.querySelector('.cursor__dot');
  const ring = cursor.querySelector('.cursor__ring');
  const label = cursor.querySelector('.cursor__label');

  const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

  gsap.set(cursor, { opacity: 0 });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    gsap.to(cursor, { opacity: 1, duration: 0.3, overwrite: 'auto' });
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });

  document.addEventListener('mouseleave', () => gsap.to(cursor, { opacity: 0, duration: 0.3 }));
  window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));

  document.addEventListener('pointerover', (e) => {
    const labelled = e.target.closest('[data-cursor]');
    const hover = e.target.closest('a, button, label, [data-magnetic], .skill');
    cursor.classList.toggle('is-label', !!labelled);
    cursor.classList.toggle('is-hover', !!hover && !labelled);
    if (labelled) label.textContent = labelled.dataset.cursor;
  });
}
