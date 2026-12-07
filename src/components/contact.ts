import { profile } from '../data/profile';
import { icon } from '../lib/icons';
import { qs } from '../lib/utils';

/* =====================================================================
 * CONTACT — animated links + a fully validated, accessible form.
 *
 * Backend wiring: set the `VITE_CONTACT_ENDPOINT` environment variable
 * (Formspree, Basin, a serverless route…). The form POSTs JSON there.
 * In local dev without an endpoint it stays a demo; in a production build
 * with no endpoint it refuses to fake success and offers the mail fallback.
 * ===================================================================== */

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();
const IS_DEMO = import.meta.env.DEV && CONTACT_ENDPOINT.length === 0;
const NETLIFY_FORM_NAME = 'contact';

/** Netlify Forms fallback: POST URL-encoded fields to the root. */
async function postToNetlifyForms(form: HTMLFormElement): Promise<boolean> {
  const body = new URLSearchParams();
  body.append('form-name', NETLIFY_FORM_NAME);

  new FormData(form).forEach((value, key) => {
    body.append(key, typeof value === 'string' ? value : '');
  });

  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

interface Rule {
  id: string;
  label: string;
  check: (value: string) => string | null;
}

const rules: Rule[] = [
  { id: 'f-name', label: 'name', check: (v) => (v.trim().length >= 2 ? null : 'Please enter your name.') },
  {
    id: 'f-email',
    label: 'email',
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'That email doesn\u2019t look right.'),
  },
  { id: 'f-subject', label: 'subject', check: (v) => (v.trim().length >= 3 ? null : 'Add a short subject (3+ characters).') },
  { id: 'f-message', label: 'message', check: (v) => (v.trim().length >= 12 ? null : 'Tell me a little more (12+ characters).') },
];

export function renderContactLinks(): void {
  const root = document.getElementById('contact-links');
  if (!root) return;

  root.innerHTML = `
    <div>
      <span class="contact__availability"><span class="status-dot" aria-hidden="true"></span>${profile.availability}</span>
    </div>
    ${profile.socials
      .map(
        (s) => `
      <a class="contact__link" href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="contact__link-main">
          <span class="contact__link-label">${icon(s.icon)}${s.label}</span>
          <span class="contact__link-value">${s.handle ?? s.label}</span>
        </span>
        <span class="contact__link-arrow" aria-hidden="true">${icon('arrow-up-right')}</span>
      </a>`,
      )
      .join('')}`;
}

export function initContactForm(): void {
  const form = qs<HTMLFormElement>('#contact-form');
  if (!form) return;

  // Wire aria-describedby for each field error.
  rules.forEach((r) => {
    const input = qs<HTMLInputElement>(`#${r.id}`, form);
    input?.setAttribute('aria-describedby', `${r.id}-error`);
  });

  const validateField = (rule: Rule): boolean => {
    const input = qs<HTMLInputElement>(`#${rule.id}`, form);
    const error = qs<HTMLElement>(`#${rule.id}-error`, form);
    if (!input || !error) return true;
    const message = rule.check(input.value);
    input.setAttribute('aria-invalid', String(!!message));
    error.textContent = message ?? '';
    return !message;
  };

  rules.forEach((rule) => {
    const input = qs<HTMLInputElement>(`#${rule.id}`, form);
    input?.addEventListener('blur', () => validateField(rule));
    input?.addEventListener('input', () => {
      // Clear the error the moment the value becomes valid again.
      if (input.getAttribute('aria-invalid') === 'true') validateField(rule);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = qs<HTMLElement>('#form-status', form);

    const results = rules.map((rule) => validateField(rule));
    const firstInvalid = rules[results.indexOf(false)];
    if (firstInvalid) {
      qs<HTMLElement>(`#${firstInvalid.id}`, form)?.focus();
      if (status) {
        status.textContent = 'check the highlighted fields';
        status.className = 'contact__form-note is-err';
      }
      return;
    }

    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const label = button.querySelector('.btn__label');
    button.disabled = true;
    if (label) label.textContent = 'Transmitting…';
    if (status) {
      status.textContent = 'sending…';
      status.className = 'contact__form-note';
    }

    let ok = true;
    if (CONTACT_ENDPOINT) {
      try {
        const data = Object.fromEntries(new FormData(form).entries());
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        ok = res.ok;
      } catch {
        ok = false;
      }
    } else if (IS_DEMO) {
      await new Promise((r) => setTimeout(r, 850)); // local demo latency
    } else {
      ok = await postToNetlifyForms(form);
    }

    button.disabled = false;
    if (label) label.textContent = 'Send message';

    if (ok) {
      showSuccess();
    } else if (status) {
      status.textContent = 'send failed — email me directly instead';
      status.className = 'contact__form-note is-err';
    }
  });

  const showSuccess = (): void => {
    const fields = [...form.querySelectorAll('.field, .contact__submit-row')];
    const wrap = document.createElement('div');
    wrap.className = 'form-fields';
    form.prepend(wrap);
    fields.forEach((el) => wrap.appendChild(el));

    const success = document.createElement('div');
    success.className = 'contact__success';
    success.innerHTML = `
      <h3>Message sent.</h3>
      <p>Thanks for reaching out — I'll get back to you as soon as I can. If it's urgent, email lands in the same inbox:
      <a class="accent" href="mailto:${profile.email}">${profile.email}</a>.</p>
      <button class="btn btn--ghost btn--sm" type="button" data-reset>Send another</button>
    `;
    form.appendChild(success);
    form.classList.add('is-sent');
    success.querySelector<HTMLElement>('h3')?.setAttribute('tabindex', '-1');
    success.querySelector<HTMLElement>('h3')?.focus();

    success.querySelector('[data-reset]')?.addEventListener('click', () => {
      form.classList.remove('is-sent');
      success.remove();
      qs<HTMLInputElement>('#f-name', wrap)?.focus();
    });
  }
}
