/** Experience timeline: rail fills with scroll, dots light up as entries pass. */
export function initTimeline({ motion }) {
  const tl = document.querySelector('[data-timeline]');
  if (!tl) return;
  const entries = tl.querySelectorAll('[data-tl]');

  if (!motion) {
    entries.forEach((e) => e.classList.add('is-active'));
    return;
  }
  const { gsap, ScrollTrigger } = window;

  gsap.to('[data-timeline-fill]', {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 }
  });

  entries.forEach((entry) => {
    ScrollTrigger.create({
      trigger: entry,
      start: 'top 60%',
      onToggle: (self) => entry.classList.toggle('is-active', self.progress > 0 || self.isActive),
      onLeaveBack: () => entry.classList.remove('is-active')
    });
    gsap.from(entry.querySelectorAll('.tl__year, .tl__body > *'), {
      y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06,
      scrollTrigger: { trigger: entry, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });
}
