import type { Project } from './types';

/* =====================================================================
 * WORK & TRAINING — every entry below is grounded in the CV:
 *
 *   01  Manage Your Trip Ltd.   Full Stack Developer   03/2021 – 10/2022
 *   02  Elbit Systems           Production Operations  10/2023 – present
 *   03  BlueTech                IBM Mainframe training  08/2024 – 01/2025
 *
 * No invented projects, metrics, screenshots or repository links. The
 * wireframe visuals are clearly illustrative placeholders; replace a
 * `mock` with a real screenshot via `image` when one exists.
 *
 * Per project:
 *   layout  "left"  → visual left, info right
 *           "right" → info left, visual right
 *           "wide"  → full-width cinematic showcase
 * ===================================================================== */

export const projects: Project[] = [
  {
    id: 'manage-your-trip',
    index: '01',
    title: 'Manage Your Trip',
    category: 'Travel platform',
    tagline: 'Front-end, APIs and integrations for a travel company\'s mobile app and website.',
    description:
      'Front-end development for a travel company\'s mobile app and website — translating client requirements into application designs and system requirements, with API methods connected to SQL Server and integrations for external services.',
    problem:
      'A travel company needed its mobile app and website front end developed and maintained, with client requirements translated into concrete application designs and system requirements — and with API methods wired to the SQL database and to external services already in the system.',
    approach:
      'Managed front-end development for the mobile app and website, turned client requirements into application designs and system requirements, and developed API methods connected to the SQL database while integrating external APIs with the existing system.',
    features: [
      'Front-end ownership for the mobile app and website',
      'Client requirements translated into application designs and system requirements',
      'API methods connected to an SQL database',
      'External API integration with the existing system',
    ],
    tech: ['Angular 6', '.NET Framework', 'ASP.NET Core', 'SQL Server'],
    links: {},
    layout: 'left',
    mock: 'commerce',
  },
  {
    id: 'plant-erp-operations',
    index: '02',
    title: 'Plant ERP Operations',
    category: 'Enterprise systems',
    tagline: 'Day-to-day production operations inside an ERP-driven manufacturing plant.',
    description:
      'Coordinating production operations in a plant ERP system — workforce attendance reporting, production tracking and inventory management — while keeping supply, equipment and documentation records accurate and up to date.',
    problem:
      'Production operations across departments depend on accurate, current records: workforce attendance, production tracking, inventory, supply availability, machinery and measurement-equipment calibration, work instructions, job cards and safety documentation.',
    approach:
      'Coordinate day-to-day production operations through the plant ERP system, work with production planning teams across departments, support ERP processes and upcoming production projects, and keep equipment and documentation records accurate and up to date.',
    features: [
      'Workforce attendance reporting, production tracking and inventory management in ERP',
      'Cross-department production planning and ERP process support',
      'Production supply availability and machinery / measurement-equipment records',
      'Calibration schedules, work instructions, job cards and safety records',
    ],
    tech: ['ERP Processes', 'Production Planning', 'Inventory Management', 'Documentation & Compliance'],
    links: {},
    layout: 'right',
    mock: 'dashboard',
  },
  {
    id: 'ibm-mainframe-track',
    index: '03',
    title: 'IBM Mainframe Track',
    category: 'Mainframe training',
    tagline: 'COBOL, JCL, CICS and DB2 — enterprise computing from the inside.',
    description:
      'Training in COBOL development in an IBM Mainframe environment, including JCL job construction and execution, CICS interfaces and DB2 database work.',
    problem:
      'An enterprise mainframe track: learning COBOL development in an IBM Mainframe environment, JCL job construction and execution, CICS interfaces, and DB2 database work.',
    approach:
      'Completed the BlueTech IBM Mainframe COBOL bootcamp, studying COBOL development in a mainframe environment and working through JCL, CICS and DB2 exercises.',
    features: [
      'COBOL development in an IBM Mainframe environment',
      'JCL job construction and execution',
      'CICS interfaces',
      'DB2 database work',
    ],
    tech: ['COBOL', 'JCL', 'CICS', 'DB2'],
    links: {},
    layout: 'wide',
    mock: 'pipeline',
  },
];

/* Independent builds deployed on their own subdomains. These are real,
 * live projects: each card links straight to the deployed app. */
export const smallerProjects: Project[] = [
  {
    id: 'atlas-logistics',
    index: '04',
    title: 'Atlas Logistics',
    category: 'Live build · Fleet operations',
    tagline: 'A fleet and logistics platform — vehicles, drivers, deliveries, routes and operational analytics.',
    description:
      'A cloud-native logistics and fleet management platform covering vehicles, drivers, deliveries, warehouses, dispatchers, routes, maintenance and operational analytics.',
    problem:
      'Logistics operations span vehicles, drivers, deliveries, warehouses, dispatchers, routes, maintenance and inventory movement.',
    approach:
      'A .NET clean-architecture backend with an Angular front end, PostgreSQL persistence, JWT auth and SignalR real-time tracking.',
    features: [
      'Vehicle, driver and delivery management',
      'Routes, warehouses and maintenance',
      'Operational analytics',
      'Real-time tracking via SignalR',
    ],
    tech: ['Angular', '.NET', 'PostgreSQL', 'SignalR'],
    links: {
      demo: 'https://atlas.eranhelbitz.com/',
      github: 'https://github.com/helbitz/atlas-logistics',
    },
    layout: 'right',
    mock: 'dashboard',
  },
  {
    id: 'nexus-platform',
    index: '05',
    title: 'Nexus Platform',
    category: 'Live build · E-commerce SaaS',
    tagline: 'A multi-tenant e-commerce platform — catalog, orders and event-driven services.',
    description:
      'A multi-tenant SaaS e-commerce platform documented around clean architecture, event-driven services and an Angular front end.',
    problem:
      'Multi-tenant e-commerce needs clear service boundaries and event-driven communication across catalog and order flows.',
    approach:
      'Clean Architecture with .NET and Angular, PostgreSQL persistence, RabbitMQ messaging and Elasticsearch search.',
    features: [
      'Multi-tenant SaaS boundaries',
      'Clean Architecture documentation',
      'Event-driven messaging',
      'Angular front end',
    ],
    tech: ['Angular', '.NET', 'PostgreSQL', 'RabbitMQ'],
    links: {
      demo: 'https://nexus.eranhelbitz.com/',
      github: 'https://github.com/helbitz/nexus-platform',
    },
    layout: 'right',
    mock: 'commerce',
  },
  {
    id: 'ai-hub',
    index: '06',
    title: 'AI Hub',
    category: 'Live build · AI discovery',
    tagline: 'An operating directory for AI users — discover, compare and run free models.',
    description:
      'A static Angular demo of an AI model discovery directory: free API offers, model comparisons, local hardware calculators, pricing and free-tier change tracking.',
    problem:
      'Free AI options are scattered across providers, pricing pages and changelogs; this directory brings discovery, comparison and local-run checks into one place.',
    approach:
      'A static Angular site with mock data driving the discovery, model comparison and local-AI views.',
    features: [
      'Free AI model discovery',
      'Pricing and free-tier comparison',
      'Local hardware guidance',
      'Static mock-data demo',
    ],
    tech: ['Angular', 'Static data', 'AI directory'],
    links: {
      demo: 'https://freetokenz.eranhelbitz.com/',
      github: 'https://github.com/helbitz/freetokenz',
    },
    layout: 'right',
    mock: 'generic',
  },
];
