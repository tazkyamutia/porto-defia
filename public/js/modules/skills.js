/** Expertise list: floating image preview that follows the pointer, plus a scroll-reactive marquee. */
export function initSkills({ motion, fine }) {
  const list = document.querySelector('[data-skills]');
  if (!list) return;
  const { gsap } = window;

  // Marquee — runs continuously, nudged by scroll velocity
  const track = document.querySelector('[data-marquee]');
  if (track && motion) {
    const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    window.ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        gsap.to(loop, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
      }
    });
  }

  if (!motion || !fine) return;
  const preview = document.querySelector('.skill-preview');
  const img = preview.querySelector('img');
  const px = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' });
  const py = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' });
  const rot = gsap.quickTo(preview, 'rotate', { duration: 0.8, ease: 'power3' });
  let lastX = 0;

  list.addEventListener('pointermove', (e) => {
    px(e.clientX - 110 + 140);
    py(e.clientY - 140);
    rot(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
    lastX = e.clientX;
  });
  list.querySelectorAll('.skill').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      if (img.getAttribute('src') !== row.dataset.preview) img.src = row.dataset.preview;
      gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out' });
    });
  });
  list.addEventListener('pointerleave', () => gsap.to(preview, { opacity: 0, scale: 0.6, duration: 0.4, ease: 'expo.out' }));
}
