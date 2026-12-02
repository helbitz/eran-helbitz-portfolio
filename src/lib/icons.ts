/* =====================================================================
 * Tiny inline icon set (24×24 viewBox, stroke-based unless noted).
 * Use `icon('github')` or a `data-icon="name"` attribute (hydrated by
 * hydrateIcons below).
 * ===================================================================== */

const STROKE = 'stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

const paths: Record<string, string> = {
  logo: '<path d="m9 7-5 5 5 5" /><path d="m15 7 5 5-5 5" /><path d="m13.2 4-2.4 16" />',
  'arrow-up-right': '<path d="M7 17 17 7" /><path d="M8 7h9v9" />',
  'arrow-down': '<path d="M12 5v14" /><path d="m5 12 7 7 7-7" />',
  chevron: '<path d="m6 9 6 6 6-6" />',
  close: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'chevron-plus': '<path d="M12 5v14" /><path d="M5 12h14" />',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15" />',
  check: '<path d="m4.5 12.5 5 5 10-11" />',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7.5 7.3 5.4a2 2 0 0 0 2.4 0l7.3-5.4" />',
  phone: '<path d="M4.5 6.5a2 2 0 0 1 2-2h2.2l1.5 4-1.9 1.4a12.4 12.4 0 0 0 6 6l1.4-1.9 4 1.5v2.2a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 6.5Z" />',
  globe: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />',
  github:
    '<path fill="currentColor" stroke="none" d="M12 1.8a10.2 10.2 0 0 0-3.23 19.89c.51.09.7-.22.7-.49v-1.9c-2.84.62-3.44-1.21-3.44-1.21-.47-1.18-1.14-1.5-1.14-1.5-.93-.63.07-.62.07-.62 1.03.08 1.57 1.06 1.57 1.06.91 1.57 2.4 1.11 2.98.85.09-.66.36-1.11.65-1.37-2.27-.26-4.65-1.14-4.65-5.06 0-1.12.4-2.03 1.06-2.75-.11-.26-.46-1.3.1-2.71 0 0 .86-.28 2.82 1.05a9.8 9.8 0 0 1 5.14 0c1.95-1.33 2.81-1.05 2.81-1.05.57 1.41.22 2.45.11 2.71a3.95 3.95 0 0 1 1.06 2.75c0 3.93-2.39 4.79-4.67 5.05.37.31.7.94.7 1.9v2.82c0 .27.18.59.71.49A10.2 10.2 0 0 0 12 1.8Z"/>',
  linkedin:
    '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z"/>',
  x: '<path fill="currentColor" stroke="none" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.66l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/>',
};

export function icon(name: string, cls = ''): string {
  const p = paths[name] ?? paths['arrow-up-right'];
  const viewBox = name === 'github' || name === 'linkedin' ? '0 0 24 24' : '0 0 24 24';
  return `<svg viewBox="${viewBox}" aria-hidden="true" ${cls ? `class="${cls}"` : ''} ${STROKE}>${p}</svg>`;
}

/** Replace every `[data-icon]` element's content with its SVG. */
export function hydrateIcons(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon;
    if (name) {
      el.innerHTML = icon(name);
      delete el.dataset.icon;
    }
  });
}
