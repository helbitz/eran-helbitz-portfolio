import type { HeroCopy, Profile } from './types';

/* =====================================================================
 * PERSONAL INFORMATION — sourced from `Eran_Helbitz_CV_Compatible.pdf`.
 * Name, contact, education and role history all match the CV.
 * ===================================================================== */

export const profile: Profile = {
  name: 'Eran Helbitz',
  monogram: 'EH',
  title: 'Software Developer & AI Enthusiast',
  email: 'eran.helbitz@gmail.com',
  location: 'Kiryat Ono, Israel',
  phone: '+972 52-893-5678',
  languages: 'Hebrew · English (native)',
  availability: 'Open to full-stack & AI-assisted development roles',
  socials: [
    { id: 'github', label: 'GitHub', handle: '@helbitz', url: 'https://github.com/helbitz', icon: 'github' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/eran-helbitz',
      url: 'https://www.linkedin.com/in/eran-helbitz/',
      icon: 'linkedin',
    },
    { id: 'email', label: 'Email', handle: 'eran.helbitz@gmail.com', url: 'mailto:eran.helbitz@gmail.com', icon: 'mail' },
    { id: 'phone', label: 'Phone', handle: '+972 52-893-5678', url: 'tel:+972528935678', icon: 'phone' },
  ],
};

export const hero: HeroCopy = {
  name: profile.name,
  role: profile.title,
  titleLines: [
    { text: 'Building software that is' },
    { text: 'powerful, intuitive,' },
    { text: 'and impossible to ignore.', accent: true },
  ],
  statement:
    'Software developer with professional full-stack experience in Angular and .NET — experienced in AI-assisted development, local LLM deployment and agentic workflows.',
  primaryCta: { label: 'View my experience', href: '#experience' },
  secondaryCta: { label: 'Get in touch', href: '#contact' },
};
