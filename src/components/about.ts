import { about } from '../data/about';

/* ABOUT — statement / biography / focus areas / animated stats. */
export function renderAbout(): void {
  const body = document.getElementById('about-body');
  const stats = document.getElementById('about-stats');
  if (!body || !stats) return;

  // De-emphasize the second half of the statement for typographic rhythm.
  const dimFrom = Math.ceil(about.statement.length / 2);
  const lines = about.statement.map((line, i) =>
    i >= dimFrom ? `<span class="dim-word">${line}</span>` : `<span>${line}</span>`,
  );

  body.innerHTML = `
    <div class="about__statement" data-reveal>${lines.join('<br />')}</div>
    <div class="about__bio" data-reveal style="--reveal-delay:120ms">
      ${about.biography.map((p) => `<p>${p}</p>`).join('')}
      <p class="about__philosophy">“${about.philosophy}”</p>
      <ul class="about__focus" aria-label="Areas of expertise">
        ${about.focusAreas.map((f) => `<li class="chip">${f}</li>`).join('')}
      </ul>
    </div>
  `;

  stats.innerHTML = about.stats
    .map(
      (s, i) => `
      <div class="stat" data-reveal style="--reveal-delay:${i * 90}ms">
        <span class="stat__tick" aria-hidden="true"></span>
        <p class="stat__value"><span data-count="${s.value}">0</span><span class="suffix">${s.suffix ?? ''}</span></p>
        <p class="stat__label">${s.label}</p>
      </div>`,
    )
    .join('');
}
