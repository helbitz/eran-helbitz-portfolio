import { navItems } from '../data/content';
import { profile } from '../data/profile';
import { icon } from '../lib/icons';
import { clamp, qsa, qs, rafThrottle } from '../lib/utils';
import { focusSection } from './section-head';

/* =====================================================================
 * NAVIGATION — floating bar, scroll elevation, active-section pill,
 * mobile overlay menu with focus trap.
 * ===================================================================== */

export function renderNav(): void {
  const header = qs('#site-header');
  if (!header) return;

  const panelLinks = navItems
    .map(
      (item, i) =>
        `<a class="nav__panel-link" href="#${item.id}" style="--i:${i}">
           <span class="idx">0${i + 1}</span>${item.label}
         </a>`,
    )
    .join('');

  const socialLinks = profile.socials
    .map(
      (s) =>
        `<a class="icon-btn" href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${s.label}">${icon(s.icon)}</a>`,
    )
    .join('');

  header.innerHTML = `
    <div class="nav__inner">
      <a class="nav__brand" href="#home" aria-label="${profile.name} — home">
        <span class="nav__mark">${icon('logo')}</span>
        <span class="nav__name">${profile.name}<small>${profile.title}</small></span>
      </a>

      <ul class="nav__links" aria-label="Section navigation">
        <li class="nav__indicator" aria-hidden="true"></li>
        ${navItems
          .map((item) => `<li><a class="nav__link" href="#${item.id}">${item.label}</a></li>`)
          .join('')}
      </ul>

      <a class="nav__cta btn btn--ghost btn--sm" href="#contact" data-magnetic>
        <span class="btn__label">Get in touch</span>
      </a>

      <button class="nav__burger" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Open menu">
        <span></span><span></span>
      </button>
    </div>

    <nav class="nav__panel" id="nav-panel" aria-label="Mobile navigation">
      ${panelLinks}
      <div class="nav__panel-foot">
        <span class="dim mono" style="font-size:.72rem">${profile.location}</span>
        <div class="nav__panel-social">${socialLinks}</div>
      </div>
    </nav>
  `;

  wireNav(header);
}

function wireNav(header: HTMLElement): void {
  const inner = qs('.nav__inner', header)!;
  const burger = qs<HTMLButtonElement>('.nav__burger', header)!;
  const panel = qs('#nav-panel', header)!;
  const indicator = qs<HTMLElement>('.nav__indicator', header);
  const links = qsa<HTMLElement>('.nav__link', header);
  const panelLinks = qsa<HTMLElement>('.nav__panel-link', header);

  /* ── Scroll elevation (hide on fast scroll-down, show on up) ── */
  let lastY = window.scrollY;
  const onScroll = rafThrottle(() => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 16);
    const scrollingDown = y > lastY + 4;
    header.style.transform =
      scrollingDown && y > inner.offsetHeight * 2 && !header.classList.contains('is-open')
        ? 'translateY(-100%)'
        : 'translateY(0)';
    lastY = y;
    updateTimeline();
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Active section: scroll-spy via IntersectionObserver ── */
  const setActive = (id: string): void => {
    links.forEach((l) => {
      const active = l.getAttribute('href') === `#${id}`;
      l.classList.toggle('is-active', active);
      active ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
    });
    panelLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
    moveIndicator(id);
  };

  const moveIndicator = (id: string): void => {
    if (!indicator) return;
    const link = links.find((l) => l.getAttribute('href') === `#${id}`);
    if (!link) return;
    indicator.classList.add('is-ready');
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.translate = `${link.offsetLeft}px 0`;
  };

  const targets = navItems
    .map((n) => document.getElementById(n.id))
    .filter((el): el is HTMLElement => el !== null);

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: '-42% 0px -55% 0px', threshold: 0 },
  );
  targets.forEach((t) => spy.observe(t));
  setActive('home');
  window.addEventListener('resize', () => {
    const active = links.find((l) => l.classList.contains('is-active'));
    if (active) moveIndicator(active.getAttribute('href')!.slice(1));
  });

  /* ── Click handling: close panel + manage focus ── */
  qsa<HTMLAnchorElement>('.nav__link, .nav__panel-link, .nav__brand, .nav__cta', header).forEach((a) => {
    a.addEventListener('click', () => {
      closeMenu();
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) focusSection(href);
    });
  });

  /* ── Burger / panel ── */
  let lastFocus: HTMLElement | null = null;

  function openMenu(): void {
    lastFocus = document.activeElement as HTMLElement;
    header.classList.add('is-open');
    document.body.classList.add('menu-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    panelLinks[0]?.focus({ preventScroll: true });
  }

  function closeMenu(): void {
    if (!header.classList.contains('is-open')) return;
    header.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    lastFocus?.focus({ preventScroll: true });
    lastFocus = null;
  }

  burger.addEventListener('click', () => {
    header.classList.contains('is-open') ? closeMenu() : openMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (!header.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = qsa<HTMLElement>('a[href], button', panel).concat([burger]);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.matchMedia('(min-width: 881px)').addEventListener('change', (e) => {
    if (e.matches) closeMenu();
  });

  /* ── Experience timeline progress ── */
  const timeline = document.querySelector<HTMLElement>('.timeline');
  const items = qsa<HTMLElement>('.timeline__item');

  function updateTimeline(): void {
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const center = window.innerHeight * 0.55;
    const progress = clamp((center - rect.top) / rect.height, 0, 1);
    timeline.style.setProperty('--fill', progress.toFixed(4));
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const node = r.top + 40;
      item.classList.toggle('is-passed', node < center);
    });
  }
  updateTimeline();
}
