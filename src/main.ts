import './styles/main.css';

import { terminalLines } from './data/content';
import { profile } from './data/profile';
import { initHeroCanvas } from './lib/hero-canvas';
import { hydrateIcons } from './lib/icons';
import { initCursor, initMagnetic, initSpotlight } from './lib/interactions';
import { initCounters } from './lib/counters';
import { initTerminal } from './lib/terminal';
import { revealIn } from './lib/utils';

import { renderSectionHeads } from './components/section-head';
import { renderNav } from './components/nav';
import { renderHero } from './components/hero';
import { renderAbout } from './components/about';
import { renderProjects } from './components/projects';
import { renderExperience } from './components/experience';
import { renderApproach } from './components/approach';
import { renderSkills } from './components/skills';
import { renderShowcase } from './components/showcase';
import { renderContactLinks, initContactForm } from './components/contact';
import { renderFooter } from './components/footer';
import { initLoader } from './components/loader';

/* =====================================================================
 * Boot — render content from data, then layer on interactivity.
 * ===================================================================== */

function boot(): void {
  document.title = `${profile.name} — ${profile.title}`;

  // 1. Structure — everything renders from /src/data.
  renderSectionHeads();
  renderHero();
  renderAbout();
  renderProjects();
  renderExperience();
  renderApproach();
  renderSkills();
  renderShowcase();
  renderContactLinks();
  renderFooter();
  hydrateIcons();

  // 2. Navigation last: scroll-spy observes rendered sections.
  renderNav();

  // 3. Behaviour.
  initCursor();
  initMagnetic();
  initSpotlight();
  initHeroCanvas();
  initCounters();
  initTerminal(terminalLines);
  initContactForm();
  revealIn();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

void initLoader();
