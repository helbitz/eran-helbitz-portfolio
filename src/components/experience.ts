import { experience } from '../data/experience';

/* EXPERIENCE — vertical timeline; rail progress + node activation are
 * driven from nav.ts (shared scroll handler). */
export function renderExperience(): void {
  const list = document.getElementById('timeline');
  if (!list) return;

  list.innerHTML = `
    ${experience
      .map(
        (entry, i) => `
      <li class="timeline__item${entry.current ? ' is-current' : ''}" data-reveal style="--reveal-delay:${i * 60}ms">
        <span class="timeline__node" aria-hidden="true"></span>
        <div class="timeline__head">
          <h3 class="timeline__role">
            ${entry.role}<span class="at" aria-hidden="true">@</span><span class="company">${entry.company}</span>
          </h3>
          <p class="timeline__period">${entry.period}${entry.location ? ` · ${entry.location}` : ''}</p>
        </div>
        <p class="timeline__summary">${entry.summary}</p>
        <ul class="timeline__list">
          ${entry.achievements.map((a) => `<li>${a}</li>`).join('')}
        </ul>
        <ul class="tech-row" aria-label="Technologies used at ${entry.company}">
          ${entry.tech.map((t) => `<li><span class="chip">${t}</span></li>`).join('')}
        </ul>
      </li>`,
      )
      .join('')}`;
}
