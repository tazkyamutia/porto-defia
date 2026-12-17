/** Project category filters with animated re-layout. */
export function initWorks({ motion }) {
  const bar = document.querySelector('[data-filters]');
  const grid = document.querySelector('[data-works-grid]');
  if (!bar || !grid) return;
  const items = [...grid.querySelectorAll('[data-work]')];
  const buttons = [...bar.querySelectorAll('[data-filter]')];
  const status = document.querySelector('[data-filter-status]');
  let busy = false;

  const relayout = () => {
    items.filter((it) => !it.classList.contains('is-hidden')).forEach((it, i) => (it.dataset.slot = String(i % 4)));
  };

  function apply(filter) {
    const match = (it) => filter === 'all' || it.dataset.category === filter;
    const label = buttons.find((b) => b.dataset.filter === filter)?.textContent.replace(/\d+$/, '').trim();
    const count = items.filter(match).length;
    if (status) status.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}${filter === 'all' ? '' : ` in ${label}`}.`;

    if (!motion) {
      items.forEach((it) => it.classList.toggle('is-hidden', !match(it)));
      relayout();
      return;
    }

    const { gsap, ScrollTrigger } = window;
    busy = true;
    const visible = items.filter((it) => !it.classList.contains('is-hidden'));
    gsap.to(visible, {
      opacity: 0, y: 30, duration: 0.35, ease: 'power2.in', stagger: 0.03,
      onComplete: () => {
        items.forEach((it) => it.classList.toggle('is-hidden', !match(it)));
        relayout();
        const shown = items.filter(match);
        // Make sure images in newly shown cards are uncovered
        gsap.set(shown.map((it) => it.querySelector('[data-reveal="mask"]')), { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(shown.map((it) => it.querySelector('img')), { scale: 1 });
        ScrollTrigger.refresh();
        gsap.fromTo(shown, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07,
          onComplete: () => { busy = false; }
        });
      }
    });
  }

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn || busy || btn.classList.contains('is-active')) return;
    buttons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    apply(btn.dataset.filter);
  });
}
