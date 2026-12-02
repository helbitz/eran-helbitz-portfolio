import type { Stat } from './types';

/* =====================================================================
 * SECTION HEADINGS & LEADS — the connective copy of the page.
 * `title` supports one <em> tag which is painted with the accent.
 * Copy reflects the CV; no invented tenure or project claims.
 * ===================================================================== */

export interface SectionHead {
  id: string;
  num: string;
  name: string;
  title: string;
  lede?: string;
}

export const sectionHeads = {
  about: {
    id: 'about',
    num: '01',
    name: 'About',
    title: 'Less résumé, more <em>story</em>.',
    lede: 'The short version — what I do, how I got here, and what I keep learning.',
  },
  projects: {
    id: 'projects',
    num: '02',
    name: 'Projects',
    title: 'Work & training, <em>from the CV</em>.',
    lede: 'Three case studies grounded in real roles: a travel-platform front end, ERP-driven production operations, and IBM Mainframe training.',
  },
  experience: {
    id: 'experience',
    num: '03',
    name: 'Experience',
    title: 'Roles, training and <em>the route here</em>.',
    lede: 'Professional roles, bootcamps, service and school — the honest sequence, no inflation.',
  },
  approach: {
    id: 'approach',
    num: '04',
    name: 'Process',
    title: 'How I <em>build</em>.',
    lede: 'Six stages, one loop. Hover or focus any stage to see what actually happens there.',
  },
  skills: {
    id: 'skills',
    num: '05',
    name: 'Stack',
    title: 'Tools I actually <em>use</em>.',
    lede: 'No percentages, no skill bars — the technologies named in the CV, each with one honest line.',
  },
  showcase: {
    id: 'showcase',
    num: '06',
    name: 'Under the hood',
    title: 'Where the <em>work</em> happens.',
    lede: 'A window into the workshop — the terminal where everything starts.',
  },
  contact: {
    id: 'contact',
    num: '07',
    name: 'Contact',
    title: 'Have a project in mind?<br /><em>Let\'s build something worth talking about.</em>',
    lede: 'Email is the fastest route — usually the same inbox you write to. The form below works too.',
  },
} satisfies Record<string, SectionHead>;

export type SectionKey = keyof typeof sectionHeads;

/* Re-exported for convenience so sections can import copy from one place. */
export type { Stat };
