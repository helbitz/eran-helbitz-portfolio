import type { SkillCategory } from './types';

/* =====================================================================
 * SKILLS — every technology below is named in the CV, with one honest
 * line on how it appears there. No proficiency percentages or levels.
 *
 * CV technical skills, verbatim:
 *   Primary:    Angular, C#, .NET, .NET Framework, ASP.NET Core,
 *               JavaScript, HTML & CSS, SQL Server, Git
 *   Additional: React, Node.js, Java
 *   Mainframe:  COBOL, JCL, CICS, DB2
 *   AI & tools: AI-assisted coding / debugging / refactoring; local LLM
 *               deployment & configuration; model selection & quantization;
 *               inference optimisation; AI agents; tool integrations;
 *               multi-agent workflows; AI API integration;
 *               Qwen, DeepSeek, GLM, Hermes Agent, Claude Code,
 *               llama.cpp, Strata, GGUF.
 * ===================================================================== */

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    caption: 'Professional front-end work and the bootcamp toolkit',
    skills: [
      { name: 'Angular', note: 'Professional front-end development — Angular 6 on a travel platform\'s mobile app and website.' },
      { name: 'JavaScript', note: 'Core front-end language across professional work and bootcamp projects.' },
      { name: 'HTML & CSS', note: 'Building and maintaining production front-end interfaces.' },
      { name: 'React', note: 'Covered in the SpeedTech bootcamp; listed among additional technologies in the CV.' },
      { name: 'jQuery', note: 'Part of the bootcamp curriculum.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    caption: 'APIs, services and the .NET ecosystem',
    skills: [
      { name: 'C#', note: 'Backend language for API development in professional full-stack work.' },
      { name: '.NET', note: 'Full-stack development alongside Angular; APIs connected to SQL databases.' },
      { name: '.NET Framework', note: 'Used in a professional full-stack role alongside ASP.NET Core.' },
      { name: 'ASP.NET Core', note: 'API and backend development in that same role.' },
      { name: 'Node.js', note: 'Covered in the SpeedTech bootcamp; JavaScript-based work.' },
      { name: 'Java', note: 'Listed among additional technologies on the CV.' },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise & Mainframe',
    caption: 'ERP operations and IBM Mainframe fundamentals',
    skills: [
      { name: 'SQL Server', note: 'SQL database work — API methods connected to SQL Server in a professional role.' },
      { name: 'ERP Processes', note: 'Daily production operations: attendance, tracking, inventory and documentation.' },
      { name: 'COBOL', note: 'IBM Mainframe development training (BlueTech bootcamp).' },
      { name: 'JCL', note: 'Job construction and execution in the mainframe environment.' },
      { name: 'CICS', note: 'Mainframe transaction interfaces.' },
      { name: 'DB2', note: 'Database work in the IBM Mainframe environment.' },
    ],
  },
  {
    id: 'ai-tools',
    label: 'AI & Tooling',
    caption: 'Local models, agentic workflows and the toolchain',
    skills: [
      { name: 'AI-Assisted Development', note: 'AI-assisted coding, debugging and refactoring workflows.' },
      { name: 'Local LLM Deployment', note: 'Deploying and configuring local models.' },
      { name: 'Model Quantization', note: 'Model selection and quantization, including GGUF.' },
      { name: 'Inference Optimization', note: 'Tuning inference for locally run models.' },
      { name: 'AI Agents', note: 'Agentic development workflows and tool integrations.' },
      { name: 'AI API Integration', note: 'Integrating AI APIs into development workflows.' },
      { name: 'Multi-Agent Workflows', note: 'Coordinating multiple agents and tools.' },
      { name: 'Qwen · DeepSeek · GLM', note: 'Models used with local LLM tooling, per the CV.' },
      { name: 'Claude Code', note: 'Agentic coding tool named in the CV.' },
      { name: 'Hermes Agent', note: 'Agent tooling named in the CV.' },
      { name: 'llama.cpp', note: 'Local inference tooling.' },
      { name: 'GGUF', note: 'Model format used for quantized local models.' },
      { name: 'Strata', note: 'AI tooling named in the CV.' },
      { name: 'Git', note: 'Version control across projects and bootcamp work.' },
    ],
  },
];

/** Flat lookup used by hover-detail panels. */
export const allSkills = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({ ...s, category: c.label })),
);
