import { scrollToTarget } from './scroll.js';

/** Header behaviour, mobile menu, in-page anchor scrolling and active-section state. */
export function initNav(ctx) {
  const nav = document.querySelector('[data-nav]');
  const menu = document.querySelector('[data-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const toggleText = toggle?.querySelector('.nav__toggle-text');
  const menuLinks = menu ? [...menu.querySelectorAll('a')] : [];
  const isHome = document.body.dataset.page === 'home';
  let open = false;

  // ── Always visible: compact bar + reading progress once the page scrolls ──
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      nav.classList.toggle('is-scrolled', y > 24);
      nav.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // ── Mobile menu ────────────────────────────────────────────────
  function setMenu(state) {
    if (!menu || open === state) return;
    open = state;
    document.documentElement.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    toggleText.textContent = open ? toggleText.dataset.close : toggleText.dataset.open;
    menuLinks.forEach((a) => (a.tabIndex = open ? 0 : -1));
    open ? ctx.lenis?.stop() : ctx.lenis?.start();

    const bg = menu.querySelector('.menu__bg');
    const words = menu.querySelectorAll('.menu__word, .menu__num');
    const foot = menu.querySelector('.menu__foot');

    if (!ctx.motion) {
      menu.classList.toggle('is-open', open);
      bg.style.clipPath = open ? 'circle(150% at calc(100% - 3rem) 2.4rem)' : '';
      if (open) menuLinks[0]?.focus();
      return;
    }
    const { gsap } = window;
    gsap.killTweensOf([bg, words, foot]);
    if (open) {
      menu.classList.add('is-open');
      gsap.timeline()
        .to(bg, { clipPath: 'circle(150% at calc(100% - 3rem) 2.4rem)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, '-=0.45')
        .fromTo(foot, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.6')
        .add(() => menuLinks[0]?.focus({ preventScroll: true }));
    } else {
      gsap.timeline({ onComplete: () => menu.classList.remove('is-open') })
        .to([words, foot], { yPercent: -110, opacity: 0, duration: 0.4, ease: 'expo.in', stagger: 0.02 })
        .to(bg, { clipPath: 'circle(0% at calc(100% - 3rem) 2.4rem)', duration: 0.7, ease: 'expo.inOut' }, '-=0.15')
        .set([words, foot], { clearProps: 'all' });
    }
  }

  toggle?.addEventListener('click', () => setMenu(!open));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) { setMenu(false); toggle.focus(); }
  });

  // ── Anchor links: smooth scroll on the home page ───────────────
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const target = url.hash === '#top' ? document.body : document.querySelector(url.hash);
    if (!target) return;
    e.preventDefault();
    const wasOpen = open;
    setMenu(false);
    setTimeout(() => scrollToTarget(ctx, url.hash === '#top' ? 0 : target), wasOpen ? 500 : 0);
  });

  // ── Arriving on the home page with a hash (e.g. from a case study) ──
  if (isHome && location.hash.length > 1) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => ctx.lenis ? ctx.lenis.scrollTo(target, { immediate: true }) : target.scrollIntoView());
  }

  // ── Sliding marker: follows the hovered link, rests under the current section ──
  const primary = nav.querySelector('.nav__primary');
  const ind = nav.querySelector('.nav__ind');
  const navLinks = [...nav.querySelectorAll('.nav__links a')];
  let hovering = false, placedOnce = false;
  const current = () => navLinks.find((l) => l.classList.contains('is-current'));
  const place = (a) => {
    if (!ind || !primary) return;
    if (!a || !primary.offsetWidth) { ind.classList.remove('is-on'); return; }
    const pr = primary.getBoundingClientRect();
    const r = a.querySelector('.nav__label').getBoundingClientRect();
    if (!placedOnce) ind.classList.add('no-anim'); // first appearance: no slide in from the left edge
    ind.style.width = `${r.width}px`;
    ind.style.transform = `translateX(${r.left - pr.left}px)`;
    ind.classList.add('is-on');
    if (!placedOnce) { placedOnce = true; requestAnimationFrame(() => ind.classList.remove('no-anim')); }
  };
  navLinks.forEach((l) => {
    l.addEventListener('mouseenter', () => { hovering = true; place(l); });
    l.addEventListener('focus', () => place(l));
    l.addEventListener('blur', () => place(current()));
  });
  primary?.addEventListener('mouseleave', () => { hovering = false; place(current()); });
  window.addEventListener('resize', () => place(current()));
  document.fonts?.ready.then(() => place(current()));

  // ── Active section highlighting ────────────────────────────────
  if (isHome && 'IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.nav__links a')];
    const byId = (id) => links.find((l) => l.hash === `#${id}`);
    // 'expertise' has no menu item: while it is in view no link is marked current
    const sections = ['top', 'about', 'expertise', 'works', 'experience', 'journal', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((l) => { l.classList.remove('is-current'); l.removeAttribute('aria-current'); });
          const l = byId(en.target.id);
          if (l) { l.classList.add('is-current'); l.setAttribute('aria-current', 'true'); }
          if (!hovering) place(l || null);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }
}
