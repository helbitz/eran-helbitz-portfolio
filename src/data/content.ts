import type { ApproachStep, NavItem, TerminalLine } from './types';

/* =====================================================================
 * PROCESS / NAV / TERMINAL — safe to edit in place.
 * ===================================================================== */

export const approach: ApproachStep[] = [
  {
    num: '01',
    title: 'Understand',
    blurb: 'The problem before the solution.',
    detail:
      'Interviews, support tickets, watching real users do real work. The most expensive bugs are the ones where we solved the wrong problem beautifully.',
  },
  {
    num: '02',
    title: 'Architect',
    blurb: 'Shape it on paper, cheaply.',
    detail:
      'Contracts, data models and failure modes sketched before the first commit. Boring, obvious architecture is the goal — cleverness spent where it pays.',
  },
  {
    num: '03',
    title: 'Build',
    blurb: 'Small steps on main.',
    detail:
      'Typed end to end, feature by feature, behind flags. Code that reads well at 3 a.m. during an incident beats code that is merely clever.',
  },
  {
    num: '04',
    title: 'Test',
    blurb: 'Prove it, then automate the proof.',
    detail:
      'Critical paths get integration tests; golden paths get regression suites. If it broke once, CI now watches it forever.',
  },
  {
    num: '05',
    title: 'Refine',
    blurb: 'The last 10% is the product.',
    detail:
      'Empty states, loading states, error copy, keyboard flows, 60fps on a mid-range phone. Details users feel but never name.',
  },
  {
    num: '06',
    title: 'Deploy',
    blurb: 'Ship tired. Monitor honest.',
    detail:
      'Feature flags, gradual rollout, dashboards and alerts wired before launch. The deploy button stays boring for everyone after me.',
  },
];

/* Section ids must match the <section id="…"> elements in index.html. */
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

/* Decorative terminal session (see /src/components/showcase.ts).
 * It reads from profile + skills, so it stays truthful by construction.
 * Add or remove lines freely. */
export const terminalLines: TerminalLine[] = [
  { kind: 'prompt', text: 'whoami' },
  { kind: 'output', text: 'software developer — full-stack (Angular + .NET) & AI-assisted workflows' },
  { kind: 'prompt', text: 'cat stack.json | jq ".primary"' },
  { kind: 'output', text: '["Angular", "C#", ".NET", "ASP.NET Core", "SQL Server", "Git"]' },
  { kind: 'prompt', text: 'dotnet build --warnaserror' },
  { kind: 'ok', text: 'Build succeeded. 0 Warning(s) 0 Error(s)' },
  { kind: 'prompt', text: 'cat ai-stack.txt' },
  { kind: 'output', text: 'local LLMs (GGUF · llama.cpp) · Qwen · DeepSeek · GLM · agents' },
  { kind: 'prompt', text: 'git status --short' },
  { kind: 'muted', text: 'clean — all changes reviewed before commit' },
  { kind: 'prompt', text: 'curl -s https://api.example.com/health' },
  { kind: 'ok', text: '{ "status": "online" }' },
];
