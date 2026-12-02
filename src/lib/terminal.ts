import type { TerminalLine } from '../data/types';
import { prefersReducedMotion, qs } from './utils';

/* =====================================================================
 * TERMINAL — types the session out when it scrolls into view, once.
 * Reduced motion: the whole session appears instantly.
 * ===================================================================== */

export function initTerminal(lines: TerminalLine[]): void {
  const bodyEl = qs<HTMLPreElement>('#terminal-body');
  if (!bodyEl) return;
  const body: HTMLElement = bodyEl; // non-nullable alias for closures

  const ps1 = '<span class="ps1">❯</span>';

  const lineHtml = (line: TerminalLine, text = line.text): string => {
    switch (line.kind) {
      case 'prompt':
        return `<span class="tl tl--prompt">${ps1}${escapeHtml(text)}</span>`;
      case 'ok':
        return `<span class="tl tl--ok">${escapeHtml(text)}</span>`;
      case 'muted':
        return `<span class="tl tl--muted">${escapeHtml(text)}</span>`;
      default:
        return `<span class="tl tl--output">${escapeHtml(text)}</span>`;
    }
  };

  const renderAll = (): void => {
    body.innerHTML = lines.map((l) => lineHtml(l)).join('\n') + `\n${ps1}<span class="caret"></span>`;
  };

  if (prefersReducedMotion()) {
    renderAll();
    return;
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      void run();
    },
    { threshold: 0.35 },
  );
  io.observe(body);

  async function run(): Promise<void> {
    body.textContent = '';
    const caretLine = document.createElement('span');
    caretLine.innerHTML = `<span class="caret"></span>`;
    body.appendChild(caretLine);

    for (const line of lines) {
      if (line.kind === 'prompt') {
        // Type character by character.
        const span = document.createElement('span');
        span.className = 'tl tl--prompt';
        span.innerHTML = ps1;
        const textNode = document.createTextNode('');
        span.appendChild(textNode);
        body.insertBefore(span, caretLine);
        body.insertBefore(document.createTextNode('\n'), caretLine);
        for (let i = 0; i < line.text.length; i++) {
          textNode.nodeValue += line.text[i];
          await wait(26 + Math.random() * 26);
        }
        await wait(240);
      } else {
        const holder = document.createElement('template');
        holder.innerHTML = lineHtml(line) + '\n';
        body.insertBefore(holder.content, caretLine);
        await wait(line.kind === 'muted' ? 140 : 320);
      }
    }
    body.removeChild(caretLine);
    body.insertAdjacentHTML('beforeend', `${ps1}<span class="caret"></span>`);
  }

  const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
