/* =====================================================================
 * DOM + math helpers.
 * ===================================================================== */

export const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

export const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));

export const clamp = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Run `fn` at most once per animation frame, with the latest args. */
export function rafThrottle<A extends unknown[]>(fn: (...args: A) => void): (...args: A) => void {
  let raf = 0;
  let last: A | null = null;
  return (...args: A) => {
    last = args;
    if (!raf) {
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (last) fn(...last);
      });
    }
  };
}

/** Single IntersectionObserver that adds `.is-visible` once. */
let revealObserver: IntersectionObserver | null = null;

function getRevealObserver(): IntersectionObserver {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            revealObserver?.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
  }
  return revealObserver;
}

/** Observe any [data-reveal] descendants for scroll-in animation. */
export function revealIn(root: ParentNode = document): void {
  if (prefersReducedMotion()) {
    qsa('[data-reveal]', root).forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = getRevealObserver();
  qsa('[data-reveal]', root).forEach((el) => {
    if (!el.classList.contains('is-visible')) io.observe(el);
  });
}

/** Apply --reveal-delay stagger to children matching `selector`. */
export function stagger(root: ParentNode, selector: string, step = 90, base = 0): void {
  qsa(selector, root).forEach((el, i) => {
    (el as HTMLElement).style.setProperty('--reveal-delay', `${base + i * step}ms`);
  });
}
