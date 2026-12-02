import { navItems } from '../data/content';
import { hero, profile } from '../data/profile';
import { icon } from '../lib/icons';

/* FOOTER — brand, nav, socials, live status pill + local clock. */
export function renderFooter(): void {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const year = new Date().getFullYear();

  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <span class="footer__mark">
            <span class="box">${icon('logo')}</span>
            <span class="name">${profile.name}</span>
          </span>
          <p class="footer__tag">${hero.statement}</p>
        </div>

        <nav aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul class="footer__list">
            ${navItems
              .map((n) => `<li><a href="#${n.id}">${n.label}${icon('arrow-up-right')}</a></li>`)
              .join('')}
          </ul>
        </nav>

        <nav aria-label="Social links">
          <h3>Elsewhere</h3>
          <ul class="footer__list">
            ${profile.socials
              .map(
                (s) =>
                  `<li><a href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${s.label}${icon('arrow-up-right')}</a></li>`,
              )
              .join('')}
          </ul>
        </nav>

        <div>
          <h3>System</h3>
          <span class="footer__status"><span class="status-dot" aria-hidden="true"></span> System status: online</span>
          <p class="footer__clock">Local time — <strong id="footer-clock">--:--:--</strong></p>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© ${year} ${profile.name}. All rights reserved.</span>
        <span>Built with TypeScript + Vite — AI-assisted, human-reviewed, zero frameworks.</span>
        <a href="#home">Back to top ${icon('arrow-up-right')}</a>
      </div>
    </div>
  `;

  const clock = document.getElementById('footer-clock');
  if (!clock) return;
  const fmt = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  });
  const tick = (): void => {
    if (!document.hidden) clock.textContent = fmt.format(new Date());
  };
  tick();
  setInterval(tick, 1000);
}
