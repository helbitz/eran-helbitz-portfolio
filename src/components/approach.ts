import { approach } from '../data/content';
import { icon } from '../lib/icons';

/* =====================================================================
 * APPROACH — six-stage process.
 * Desktop: hover or focus expands a stage (first one open by default).
 * Touch/keyboard: buttons toggle independently (aria-expanded).
 * ===================================================================== */

export function renderApproach(): void {
  const list = document.getElementById('approach-list');
  if (!list) return;

  list.innerHTML = approach
    .map(
      (step, i) => `
      <li class="step${i === 0 ? ' is-open' : ''}" data-reveal style="--reveal-delay:${i * 60}ms">
        <button class="step__head" type="button" aria-expanded="${i === 0}" aria-controls="step-body-${i}">
          <span class="step__num">${step.num}</span>
          <span class="step__title">${step.title}<span class="blurb">${step.blurb}</span></span>
          <span class="step__chev" aria-hidden="true">${icon('chevron-plus')}</span>
        </button>
        <div class="step__body" id="step-body-${i}">
          <div class="step__body-inner"><p>${step.detail}</p></div>
        </div>
      </li>`,
    )
    .join('');

  const steps = Array.from(list.querySelectorAll<HTMLElement>('.step'));
  const isCoarse = window.matchMedia('(hover: none)').matches;

  steps.forEach((step) => {
    const btn = step.querySelector<HTMLButtonElement>('.step__head')!;

    btn.addEventListener('click', () => {
      // On click, this stage wins the slot (accordion behaviour).
      const wasOpen = step.classList.contains('is-open');
      steps.forEach((s) => set(s, false));
      if (!wasOpen) set(step, true);
    });

    if (!isCoarse) {
      step.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') {
          steps.forEach((s) => set(s, false));
          set(step, true);
        }
      });
    }
  });

  function set(step: HTMLElement, open: boolean): void {
    step.classList.toggle('is-open', open);
    step.querySelector('.step__head')?.setAttribute('aria-expanded', String(open));
  }
}
