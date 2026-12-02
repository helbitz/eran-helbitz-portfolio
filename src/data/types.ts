/* ------------------------------------------------------------------
 * Content models.
 * Every section of the site renders from these types — see /src/data.
 * ------------------------------------------------------------------ */

export interface SocialLink {
  id: string;
  label: string;
  handle?: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'x' | 'globe' | 'phone';
}

export interface Stat {
  /** Number the counter animates toward. */
  value: number;
  /** Rendered after the number, e.g. "+". */
  suffix?: string;
  label: string;
}

export interface HeroCopy {
  /** Small mono line above the title, e.g. the developer name. */
  name: string;
  role: string;
  /** One string per visual line. `accent` paints the line with the accent gradient. */
  titleLines: Array<{ text: string; accent?: boolean }>;
  statement: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface Profile {
  name: string;
  monogram: string;
  title: string;
  email: string;
  location: string;
  /** Phone number as displayed (CV includes one). */
  phone?: string;
  /** Native languages, e.g. "Hebrew · English (native)". */
  languages?: string;
  availability: string;
  socials: SocialLink[];
}

export interface About {
  /** Large statement, rendered in display type. */
  statement: string[];
  /** Short biography paragraphs. */
  biography: string[];
  /** One-sentence development philosophy, quoted. */
  philosophy: string;
  focusAreas: string[];
  stats: Stat[];
}

export type MockVariant = 'dashboard' | 'commerce' | 'pipeline' | 'generic';

export interface ProjectLinks {
  github?: string;
  demo?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  tagline: string;
  /** Card description — one or two sentences. */
  description: string;
  /** Shown in the detail view. */
  problem: string;
  approach: string;
  features: string[];
  tech: string[];
  links: ProjectLinks;
  /** "left" → visual left / text right, "right" → mirrored, "wide" → full-width showcase. */
  layout: 'left' | 'right' | 'wide';
  featured?: boolean;
  /** When absent, an elegant generated placeholder mock is rendered. */
  image?: string;
  imageAlt?: string;
  mock?: MockVariant;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  tech: string[];
  /** Marks the current role → highlighted timeline node. */
  current?: boolean;
}

export interface Skill {
  name: string;
  /** Short, honest note shown on hover/focus. No proficiency claims. */
  note: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  caption: string;
  skills: Skill[];
}

export interface ApproachStep {
  num: string;
  title: string;
  blurb: string;
  detail: string;
}

export interface TerminalLine {
  kind: 'prompt' | 'command' | 'output' | 'ok' | 'muted';
  text: string;
}

export interface NavItem {
  id: string;
  label: string;
}
