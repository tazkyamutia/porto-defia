import { scrollToTarget } from './scroll.js';

/** Small details: Jakarta clock, copy-email, back-to-top, case-study "next" image follow. */
export function initExtras(ctx) {
  // Local time in Jakarta
  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }

  // Copy email
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('[data-copy-label]');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = 'Copied';
      } catch {
        label.textContent = 'Press Ctrl+C';
      }
      setTimeout(() => (label.textContent = 'Copy'), 2200);
    });
  });

  // Back to top
  document.querySelector('[data-to-top]')?.addEventListener('click', () => {
    scrollToTarget(ctx, 0);
    document.querySelector('.nav__brand')?.focus({ preventScroll: true });
  });

  // Hero CTA & scroll indicator use [data-scroll-to] — handled by nav's anchor logic.
}
