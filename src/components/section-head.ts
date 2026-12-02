import { sectionHeads } from '../data/sections';
import { qs, qsa } from '../lib/utils';

/* Renders every `[data-head="key"]` placeholder into a section heading. */
export function renderSectionHeads(): void {
  qsa<HTMLElement>('[data-head]').forEach((el) => {
    const key = el.dataset.head as keyof typeof sectionHeads | undefined;
    if (!key || !(key in sectionHeads)) return;
    const head = sectionHeads[key];
    const titleId = `${head.id}-title`;

    el.innerHTML = `
      <p class="eyebrow" data-reveal="fade">
        <span class="eyebrow__num">${head.num}</span>
        ${head.name}
        <span class="eyebrow__rule" aria-hidden="true"></span>
      </p>
      <h2 class="section__title" id="${titleId}" data-reveal>${head.title}</h2>
      ${head.lede ? `<p class="section__lede" data-reveal style="--reveal-delay:90ms">${head.lede}</p>` : ''}
    `;
  });
}

/* Smooth-scroll to a section id and move focus for keyboard users. */
export function focusSection(id: string): void {
  const section = qs(id.startsWith('#') ? id : `#${id}`);
  if (!section) return;
  const focusable = section as HTMLElement;
  focusable.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => {
    focusable.focus({ preventScroll: true });
  });
}
