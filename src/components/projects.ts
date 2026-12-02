import type { Project } from '../data/types';
import { projects, smallerProjects } from '../data/projects';
import { icon } from '../lib/icons';
import { qs } from '../lib/utils';

/* =====================================================================
 * PROJECTS — large alternating showcases + generated wireframe mocks
 * + native <dialog> detail view + compact strip for smaller work.
 * ===================================================================== */

let nextMockId = 0;

export function renderProjects(): void {
  const list = document.getElementById('projects-list');
  const small = document.getElementById('projects-small');
  if (!list || !small) return;

  list.innerHTML = projects.map(renderProjectRow).join('');
  small.innerHTML = smallerProjects.map(renderMiniCard).join('');

  // The CV documents no side projects — hide the "other work" strip while empty.
  const wrap = small.closest<HTMLElement>('.projects__more-wrap');
  if (wrap) wrap.hidden = smallerProjects.length === 0;

  wireModal();
}

/* ── Row markup ─────────────────────────────────────────── */

function renderProjectRow(p: Project): string {
  const visual = `
    <button
      class="project__visual"
      type="button"
      data-project-id="${p.id}"
      data-cursor="view"
      aria-haspopup="dialog"
      aria-label="Open case study: ${p.title}"
    >
      <span class="project__ghost" aria-hidden="true">${p.index}</span>
      ${p.image ? `<img class="project__img mock" src="${p.image}" alt="${p.imageAlt ?? `${p.title} screenshot`}" loading="lazy" decoding="async" />` : renderMock(p.mock ?? 'generic')}
      <span class="project__view" aria-hidden="true">${icon('arrow-up-right')} View case</span>
    </button>`;

  const meta = `
    <div class="project__index" data-reveal="fade">
      <span class="num">${p.index}</span>
      <span class="rule" aria-hidden="true"></span>
      ${p.category}
    </div>
    <h3 class="project__title" data-reveal>${p.title}</h3>
    <p class="project__tagline" data-reveal style="--reveal-delay:60ms">${p.tagline}</p>
    <p class="project__desc" data-reveal style="--reveal-delay:110ms">${p.description}</p>
    <ul class="tech-row" data-reveal="fade" style="--reveal-delay:160ms" aria-label="Technologies used">
      ${p.tech.map((t) => `<li><span class="chip">${t}</span></li>`).join('')}
    </ul>
    <div class="project__actions" data-reveal style="--reveal-delay:200ms">
      <button class="btn btn--ghost btn--sm" type="button" data-project-id="${p.id}" aria-haspopup="dialog">
        <span>Case study</span>
      </button>
      ${p.links.github ? `<a class="icon-btn" href="${p.links.github}" target="_blank" rel="noopener noreferrer" aria-label="${p.title} on GitHub">${icon('github')}</a>` : ''}
      ${p.links.demo ? `<a class="icon-btn" href="${p.links.demo}" target="_blank" rel="noopener noreferrer" aria-label="${p.title} live demo">${icon('arrow-up-right')}</a>` : ''}
    </div>`;

  if (p.layout === 'wide') {
    return `
      <article class="project project--wide" data-spotlight>
        ${visual}
        <div class="project__body">
          <div class="project__text">${meta}</div>
          <div class="project__features" data-reveal style="--reveal-delay:120ms">
            <h4 class="modal__block-title mono accent" style="font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;font-weight:500;margin-bottom:10px">Highlights</h4>
            <ul class="modal__features">
              ${p.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        </div>
      </article>`;
  }

  return `
    <article class="project project--${p.layout}" data-spotlight>
      ${visual}
      <div class="project__text">${meta}</div>
    </article>`;
}

function renderMiniCard(p: Project): string {
  const href = p.links.demo ?? p.links.github ?? '#contact';
  return `
    <li>
      <a class="mini-card" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="mini-card__idx">${p.index} — ${p.category}</span>
        <h4>${p.title}${icon('arrow-up-right')}</h4>
        <p>${p.tagline}</p>
        <ul class="tech-row" aria-label="Technologies">
          ${p.tech.slice(0, 3).map((t) => `<li><span class="chip">${t}</span></li>`).join('')}
        </ul>
      </a>
    </li>`;
}

/* ── Generated wireframe mocks (placeholders for screenshots) ── */

function renderMock(variant: Project['mock']): string {
  const uid = `m${nextMockId++}`;
  const chrome = `
    <div class="mock__chrome" aria-hidden="true"><i></i><i></i><i></i><span class="addr"></span></div>`;

  if (variant === 'commerce') {
    return `
      <div class="mock mock--commerce" role="img" aria-label="Illustrative storefront mockup">
        <div style="display:contents">
          ${chrome}
          <div class="mock__grid">
            ${Array.from({ length: 6 }, () => `<div class="mock__product"><span></span><i></i><i></i></div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  if (variant === 'pipeline') {
    return `
      <div class="mock mock--pipeline" role="img" aria-label="Illustrative data-pipeline mockup">
        <div style="display:contents">
          ${chrome}
          <div class="mock__grid">
            <div class="mock__flow" aria-hidden="true">
              <svg viewBox="0 0 300 150" preserveAspectRatio="none">
                <path class="wire" d="M40 40h70m0 0h70m0 0h70M40 110h70m70-70v70m0 0h70M110 40v70" />
                <path class="pulse" d="M40 40h70m0 0h70m0 0h70" />
                <path class="pulse" d="M40 110h70m70-70v70m0 0h70" style="animation-delay:-1.3s" />
                <circle class="node" cx="40" cy="40" r="9" />
                <circle class="node" cx="40" cy="110" r="9" />
                <circle class="node" cx="150" cy="75" r="11" />
                <circle class="node" cx="110" cy="40" r="6" />
                <circle class="node" cx="260" cy="75" r="9" />
                <text class="node-label" x="150" y="76">INGEST</text>
                <text class="node-label" x="260" y="76">ALERT</text>
              </svg>
            </div>
            <div class="mock__log" aria-hidden="true">
              <div><span class="hl">info</span>  device=4f2e batch=218 accepted</div>
              <div><span class="hl">info</span>  rule=temp-spike matched 1×</div>
              <div class="ok">ok     escalation dispatched (2s)</div>
              <div><span class="hl">info</span>  device=b7c1 resync from cache</div>
              <div><span class="hl">info</span>  lag=41ms queue=0</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  // Default: dashboard
  const chartId = `grad-${uid}`;
  return `
    <div class="mock mock--dashboard" role="img" aria-label="Illustrative dashboard mockup">
      <div style="display:contents">
        ${chrome}
        <div class="mock__grid">
          <div class="mock__side" aria-hidden="true">${'<i></i>'.repeat(5)}</div>
          <div class="mock__main">
            <div class="mock__cards" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="mock__chart" aria-hidden="true">
              <svg viewBox="0 0 260 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="${chartId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="rgba(125,224,255,.25)"/>
                    <stop offset="1" stop-color="rgba(125,224,255,0)"/>
                  </linearGradient>
                </defs>
                <path class="fill" d="M0 78 L30 60 L60 66 L92 40 L124 52 L156 26 L190 38 L220 18 L260 30 L260 100 L0 100 Z" fill="url(#${chartId})" />
                <polyline class="ghost" points="0,88 30,80 60,84 92,70 124,76 156,62 190,70 220,58 260,66" />
                <polyline points="0,78 30,60 60,66 92,40 124,52 156,26 190,38 220,18 260,30" />
              </svg>
            </div>
            <div class="mock__rows" aria-hidden="true"><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ── Detail modal (native dialog: focus trap + Esc handled for us) ── */

function wireModal(): void {
  const modal = document.getElementById('project-modal') as HTMLDialogElement | null;
  if (!modal) return;
  let lastFocused: Element | null = null;

  const open = (id: string): void => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    lastFocused = document.activeElement;

    modal.innerHTML = `
      <div class="modal__inner">
        <button class="modal__close" type="button" aria-label="Close project details">${icon('close')}</button>
        <p class="modal__eyebrow"><span class="accent">${p.index}</span> ${p.category}</p>
        <h3 class="modal__title" id="project-modal-title">${p.title}</h3>
        <p class="modal__tagline">${p.tagline}</p>

        <div class="modal__block">
          <h4>Context</h4>
          <p>${p.problem}</p>
        </div>
        <div class="modal__block">
          <h4>What I did</h4>
          <p>${p.approach}</p>
        </div>
        <div class="modal__block">
          <h4>Highlights</h4>
          <ul class="modal__features">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
        </div>
        <div class="modal__block">
          <h4>Stack</h4>
          <ul class="tech-row">${p.tech.map((t) => `<li><span class="chip">${t}</span></li>`).join('')}</ul>
        </div>

        ${
          p.links.github || p.links.demo
            ? `<div class="modal__actions">
                 ${p.links.github ? `<a class="btn btn--ghost btn--sm" href="${p.links.github}" target="_blank" rel="noopener noreferrer"><span>Source</span>${icon('arrow-up-right')}</a>` : ''}
                 ${p.links.demo ? `<a class="btn btn--primary btn--sm" href="${p.links.demo}" target="_blank" rel="noopener noreferrer"><span>Live demo</span>${icon('arrow-up-right')}</a>` : ''}
               </div>`
            : ''
        }
      </div>`;

    modal.showModal();
    document.body.classList.add('modal-open');
    qs<HTMLElement>('.modal__close', modal)?.focus();
    qs<HTMLElement>('.modal__close', modal)?.addEventListener('click', () => modal.close());
  };

  // Delegated clicks on project cards/buttons.
  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-project-id]');
    if (trigger) {
      e.preventDefault();
      open(trigger.dataset.projectId!);
    }
  });

  modal.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    (lastFocused as HTMLElement | null)?.focus?.({ preventScroll: true });
  });

  // Click on backdrop closes.
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
}
