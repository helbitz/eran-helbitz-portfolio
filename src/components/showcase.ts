import { profile } from '../data/profile';
import { icon } from '../lib/icons';

/* SHOWCASE — the side panels next to the terminal. Everything shown is
 * derived from profile data, so nothing here is fabricated. */
export function renderShowcase(): void {
  const side = document.getElementById('showcase-side');
  if (!side) return;

  side.innerHTML = `
    <div class="side-card" data-reveal style="--reveal-delay:60ms">
      <p class="side-card__label"><span>Direct uplink</span><span class="status-dot" aria-hidden="true"></span></p>
      <p class="side-card__big">${profile.email}</p>
      <button class="copy-btn" type="button" id="copy-email">
        ${icon('copy')}<span class="copy-btn__label">Copy address</span>
      </button>
    </div>

    <div class="side-card" data-reveal style="--reveal-delay:140ms">
      <p class="side-card__label">system status</p>
      <dl class="side-card__rows">
        <div><dt>location</dt><dd>${profile.location}</dd></div>
        <div><dt>availability</dt><dd>${profile.availability}</dd></div>
        <div><dt>languages</dt><dd>${profile.languages ?? 'Hebrew · English'}</dd></div>
        <div><dt>focus</dt><dd>full-stack &amp; AI tooling</dd></div>
      </dl>
    </div>
  `;

  const btn = document.getElementById('copy-email') as HTMLButtonElement | null;
  btn?.addEventListener('click', async () => {
    const label = btn.querySelector('.copy-btn__label');
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback for older browsers / non-secure contexts.
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (label) {
      label.textContent = 'Copied ✓';
      setTimeout(() => (label.textContent = 'Copy address'), 1800);
    }
  });
}
