import { skillCategories } from '../data/skills';

/* =====================================================================
 * SKILLS — categorized cards with hover-reveal detail panel.
 * Chips are buttons: keyboard focus updates the panel too (aria-live).
 * ===================================================================== */

export function renderSkills(): void {
  const grid = document.getElementById('skills-grid');
  const detail = document.getElementById('skills-detail');
  if (!grid || !detail) return;

  grid.innerHTML = skillCategories
    .map(
      (cat, ci) => `
      <div class="skill-cat" data-spotlight data-reveal style="--reveal-delay:${ci * 80}ms">
        <p class="skill-cat__label">${cat.label}</p>
        <p class="skill-cat__caption">${cat.caption}</p>
        <ul class="skill-cat__skills">
          ${cat.skills
            .map(
              (s, si) =>
                `<li><button class="skill-chip" type="button" data-skill="${cat.id}-${si}"
                     aria-describedby="skills-detail">${s.name}</button></li>`,
            )
            .join('')}
        </ul>
      </div>`,
    )
    .join('');

  const hint = detail.innerHTML;
  let activeBtn: HTMLElement | null = null;

  const show = (catLabel: string, name: string, note: string, btn: HTMLElement): void => {
    activeBtn?.classList.remove('is-active');
    activeBtn = btn;
    btn.classList.add('is-active');
    detail.innerHTML = `
      <p class="skills__detail-cat anim">${catLabel}</p>
      <p class="skills__detail-name anim" style="animation-delay:40ms">${name}</p>
      <p class="skills__detail-note anim" style="animation-delay:80ms">${note}</p>
    `;
  };

  const clear = (): void => {
    if (detail.matches(':hover') || detail.contains(document.activeElement)) return;
    activeBtn?.classList.remove('is-active');
    activeBtn = null;
    detail.innerHTML = hint;
  };

  skillCategories.forEach((cat) =>
    cat.skills.forEach((s, si) => {
      const btn = grid.querySelector<HTMLElement>(`[data-skill="${cat.id}-${si}"]`);
      if (!btn) return;
      btn.addEventListener('pointerenter', () => show(cat.label, s.name, s.note, btn));
      btn.addEventListener('focus', () => show(cat.label, s.name, s.note, btn));
    }),
  );

  grid.addEventListener('pointerleave', clear);
}
