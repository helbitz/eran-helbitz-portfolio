import { prefersReducedMotion, qs, sleep } from '../lib/utils';

/* =====================================================================
 * LOADER — short boot sequence that covers first paint. Guarantees:
 * never blocks interaction, always dismisses (max ~2s).
 * ===================================================================== */

export async function initLoader(): Promise<void> {
  const loader = qs('#loader');
  if (!loader) return;

  const status = qs<HTMLElement>('.loader__status', loader);
  const reduce = prefersReducedMotion();
  const started = performance.now();

  if (!reduce && status) {
    const phrases = ['booting', 'linking modules', 'hydrating ui', 'ready'];
    for (let i = 0; i < phrases.length; i++) {
      status.textContent = phrases[i];
      await sleep(Math.max(160 - i * 30, 90));
    }
  }

  // Wait for webfonts (capped) so the first visible frame is final.
  try {
    await Promise.race([document.fonts?.ready ?? Promise.resolve(), sleep(900)]);
  } catch {
    /* fonts API unavailable — proceed */
  }

  const minVisible = reduce ? 120 : 700;
  const elapsed = performance.now() - started;
  if (elapsed < minVisible) await sleep(minVisible - elapsed);

  loader.classList.add('is-done');
  setTimeout(() => loader.remove(), 700);
}

/* Safety net: never let the loader outlive the page. */
setTimeout(() => {
  const loader = qs('#loader');
  if (loader && !loader.classList.contains('is-done')) {
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 700);
  }
}, 2500);
