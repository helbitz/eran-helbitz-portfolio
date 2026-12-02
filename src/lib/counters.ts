import { prefersReducedMotion, qsa } from './utils';

/* =====================================================================
 * COUNTERS — count [data-count] elements up when they scroll into view.
 * Respects reduced motion (jumps straight to the value).
 * ===================================================================== */

const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

export function initCounters(): void {
  const els = qsa<HTMLElement>('[data-count]');
  if (!els.length) return;

  const reduce = prefersReducedMotion();

  if (reduce) {
    els.forEach((el) => {
      el.textContent = el.dataset.count ?? '0';
    });
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    { threshold: 0.6 },
  );

  els.forEach((el) => io.observe(el));
}

function run(el: HTMLElement): void {
  const target = Number(el.dataset.count) || 0;
  const duration = 1400;
  const start = performance.now();

  function tick(now: number): void {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = String(Math.round(easeOutCubic(p) * target));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
