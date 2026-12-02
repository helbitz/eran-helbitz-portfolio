import type { About } from './types';

/* =====================================================================
 * ABOUT — copy and every statistic below are derived from the CV:
 * 17 technologies named in it, 3 formal training programmes, 2 native
 * languages, 2 professional roles. Nothing here is invented.
 * ===================================================================== */

export const about: About = {
  statement: [
    'I build software the way',
    'I would want it built for me',
    '— thoughtfully, honestly,',
    'down to the last pixel.',
  ],
  biography: [
    'I am a software developer with professional experience in full-stack development using Angular and .NET, and a strong, hands-on interest in emerging AI technology — AI-assisted development, local LLM deployment and configuration, and agentic workflows.',
    'Alongside software work I coordinate production operations inside an enterprise ERP environment, and I trained in IBM Mainframe development — COBOL, JCL, CICS and DB2. The through-line is the same: understand the system deeply, then make it easier to run.',
  ],
  philosophy:
    'Good software should feel inevitable. If a feature needs a paragraph of explanation, the design is not finished.',
  focusAreas: [
    'Full-stack development',
    'Front-end development',
    'API development & integration',
    'AI-assisted development',
    'Local LLM deployment',
    'AI agents & workflows',
    'Enterprise systems & ERP',
    'IBM Mainframe',
  ],
  stats: [
    { value: 17, label: 'Technologies named in my CV' },
    { value: 3, label: 'Formal training & education programmes' },
    { value: 2, label: 'Native languages — Hebrew & English' },
    { value: 2, label: 'Professional roles across software & operations' },
  ],
};
