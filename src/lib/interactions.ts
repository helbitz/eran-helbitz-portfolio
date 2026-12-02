import { clamp, prefersReducedMotion, qs } from './utils';

/* =====================================================================
 * CURSOR — lagging ring + instant dot. Only for fine pointers, disabled
 * under prefers-reduced-motion. Falls back to the native cursor.
 * ===================================================================== */

const INTERACTIVE = 'a[href], button, input, textarea, select, [tabindex], [data-cursor]';

export function initCursor(): void {
  if (prefersReducedMotion()) return;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const hover = window.matchMedia('(hover: hover)').matches;
  if (!fine || !hover) return;

  const cursorEl = qs('#cursor');
  if (!cursorEl) return;
  const ring = qs<HTMLElement>('.cursor__ring', cursorEl);
  const dot = qs<HTMLElement>('.cursor__dot', cursorEl);
  const label = qs<HTMLElement>('.cursor__label', cursorEl);
  if (!ring || !dot || !label) return;
  // Non-nullable alias for the hoisted animation loop.
  const root: HTMLElement = cursorEl;
  const ringEl: HTMLElement = ring;
  void dot;

  document.documentElement.classList.add('has-cursor');

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let rx = x;
  let ry = y;
  let raf = 0;
  let visible = false;

  function loop(): void {
    rx += (x - rx) * 0.16;
    ry += (y - ry) * 0.16;
    root.style.translate = `${x}px ${y}px`;
    ringEl.style.translate = `${rx - x}px ${ry - y}px`;
    raf = requestAnimationFrame(loop);
  }

  window.addEventListener(
    'pointermove',
    (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        if (!raf) raf = requestAnimationFrame(loop);
      }
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => {
    root.style.opacity = '0';
  });
  document.addEventListener('pointerenter', () => {
    root.style.opacity = '';
  });

  // Hover states via event delegation — cheap and no per-element listeners.
  document.addEventListener(
    'pointerover',
    (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(INTERACTIVE);
      if (target) {
        const kind = target.dataset.cursor;
        if (kind === 'view') {
          root.dataset.state = 'view';
          label.textContent = 'View';
        } else {
          root.dataset.state = 'hover';
          label.textContent = '';
        }
      }
    },
    { passive: true },
  );

  document.addEventListener(
    'pointerout',
    (e: PointerEvent) => {
      const from = (e.target as HTMLElement | null)?.closest<HTMLElement>(INTERACTIVE);
      const to = (e.relatedTarget as HTMLElement | null)?.closest<HTMLElement>(INTERACTIVE);
      if (from && from !== to) {
        delete root.dataset.state;
        label.textContent = '';
      }
    },
    { passive: true },
  );
}

/* =====================================================================
 * MAGNETIC BUTTONS — pull 1–2px toward the cursor, spring back on leave.
 * ===================================================================== */

export function initMagnetic(): void {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  document.addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = clamp(((e.clientX - r.left) / r.width - 0.5) * 8, -4, 4);
    const my = clamp(((e.clientY - r.top) / r.height - 0.5) * 8, -3, 3);
    el.style.setProperty('--mx', `${mx}px`);
    el.style.setProperty('--my', `${my}px`);
  }, { passive: true });

  document.addEventListener('pointerout', (e: PointerEvent) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]');
    if (el && !el.contains(e.relatedTarget as Node)) {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    }
  }, { passive: true });
}

/* =====================================================================
 * POINTER SPOTLIGHT — sets --mx/--my on [data-spotlight] containers so
 * CSS can position a cursor-following glow.
 * ===================================================================== */

export function initSpotlight(): void {
  const sel = '[data-spotlight]';
  document.addEventListener(
    'pointermove',
    (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}
