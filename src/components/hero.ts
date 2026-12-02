import { hero, profile } from '../data/profile';
import { icon } from '../lib/icons';

/* Renders the hero content block from profile data. */
export function renderHero(): void {
  const root = document.getElementById('hero-content');
  if (!root) return;

  const titleHtml = hero.titleLines
    .map(
      (line, i) =>
        `<span class="hero__line" style="--i:${i}"><span>${line.accent ? `<em>${line.text}</em>` : line.text}</span></span>`,
    )
    .join('');

  const socialsHtml = profile.socials
    .map(
      (s) =>
        `<li><a href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
           ${icon(s.icon)}${s.label}
         </a></li>`,
    )
    .join('');

  root.innerHTML = `
    <p class="hero__overline">
      ${icon('logo')}
      ${hero.name}
      <span class="sep" aria-hidden="true">/</span>
      ${hero.role}
    </p>

    <h1 class="hero__title">${titleHtml}</h1>

    <p class="hero__statement">${hero.statement}</p>

    <div class="hero__actions">
      <a class="btn btn--primary" href="${hero.primaryCta.href}" data-magnetic>
        <span class="btn__label">${hero.primaryCta.label}</span>
        <span class="btn__icon" data-icon="arrow-up-right" aria-hidden="true"></span>
      </a>
      <a class="btn btn--ghost" href="${hero.secondaryCta.href}" data-magnetic>
        <span class="btn__label">${hero.secondaryCta.label}</span>
      </a>
    </div>

    <ul class="hero__socials">${socialsHtml}</ul>
  `;

  const cue = document.createElement('div');
  cue.className = 'hero__cue';
  cue.setAttribute('aria-hidden', 'true');
  cue.innerHTML = `<span>scroll</span><span class="hero__cue-line"></span>`;
  document.getElementById('home')?.appendChild(cue);
}
