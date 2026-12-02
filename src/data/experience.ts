import type { ExperienceEntry } from './types';

/* =====================================================================
 * EXPERIENCE — sourced from the CV, newest role first:
 *
 *   Elbit Systems            Production Operations Coordinator   10/2023 – present
 *   BlueTech IBM Mainframe   COBOL Bootcamp                     08/2024 – 01/2025
 *   Manage Your Trip Ltd.    Full Stack Developer                03/2021 – 10/2022
 *   SpeedTech / Ort Singalovski  Software Engineering Technician 12/2019 – 09/2020
 *   Iron Dome (IDF)          Radar Operator & Platoon Medic     11/2014 – 11/2017
 *   Ben Zvi High School      Scientific track                   2012 – 2014
 *
 * No invented employers, titles, metrics or achievements.
 * ===================================================================== */

export const experience: ExperienceEntry[] = [
  {
    company: 'Elbit Systems',
    role: 'Production Operations Coordinator',
    period: 'October 2023 — Present',
    location: 'Hod Hasharon, Israel',
    current: true,
    summary:
      'Coordinate day-to-day production operations in a plant ERP environment — workforce attendance reporting, production tracking and inventory management — and keep production documentation and safety records accurate and up to date.',
    achievements: [
      'Coordinate daily production operations, including workforce attendance reporting, production tracking and inventory management through the plant ERP system',
      'Work with production planning teams across departments and support ERP processes and upcoming production projects',
      'Oversee production supply availability, machinery and measurement-equipment records and calibration schedules; maintain work instructions, job cards and safety records',
    ],
    tech: ['ERP Processes', 'Production Planning', 'Inventory Management', 'Documentation & Compliance'],
  },
  {
    company: 'BlueTech IBM Mainframe COBOL Bootcamp',
    role: 'COBOL Bootcamp — Trainee',
    period: 'August 2024 — January 2025',
    location: 'Ramat Gan, Israel',
    summary:
      'Training in COBOL development in an IBM Mainframe environment, including JCL job construction and execution, CICS interfaces and DB2 database work.',
    achievements: [
      'Completed IBM Mainframe COBOL training at the BlueTech bootcamp',
      'Studied COBOL development in an IBM Mainframe environment',
      'Built and executed JCL job flows as part of the training programme',
      'Worked with CICS interfaces and DB2 database operations',
    ],
    tech: ['COBOL', 'JCL', 'CICS', 'DB2', 'IBM Mainframe'],
  },
  {
    company: 'Manage Your Trip Ltd.',
    role: 'Full Stack Developer',
    period: 'March 2021 — October 2022',
    location: 'Netanya, Israel',
    summary:
      'Managed front-end development for the company\'s mobile app and website, translating client requirements into application designs and system requirements.',
    achievements: [
      'Managed front-end development for the company\'s mobile app and website',
      'Translated client requirements into application designs and system requirements',
      'Developed API methods connected to an SQL database and integrated external APIs with the existing system',
    ],
    tech: ['Angular 6', '.NET Framework', 'ASP.NET Core', 'SQL Server'],
  },
  {
    company: 'SpeedTech Bootcamp · Ort Singalovski College',
    role: 'Software Engineering Technician',
    period: 'December 2019 — September 2020',
    location: 'Tel Aviv, Israel',
    summary:
      'Advanced programming bootcamp covering JavaScript, HTML, CSS, jQuery, React and Node.js.',
    achievements: [
      'Completed an advanced programming bootcamp at Ort Singalovski College',
      'Covered JavaScript, HTML, CSS, jQuery, React and Node.js',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'jQuery', 'React', 'Node.js'],
  },
  {
    company: 'Iron Dome · IDF',
    role: 'Radar Operator & Platoon Medic',
    period: 'November 2014 — November 2017',
    location: 'Israel',
    summary:
      'Served in a combat role as a radar operator and platoon medic.',
    achievements: [
      'Served in a combat role as a radar operator and platoon medic',
      'Received multiple excellence awards',
    ],
    tech: [],
  },
  {
    company: 'Ben Zvi High School',
    role: 'Scientific Track',
    period: '2012 — 2014',
    location: 'Kiryat Ono, Israel',
    summary:
      'Scientific track in computer science, mathematics, physics, chemistry and English (5-unit level).',
    achievements: ['Scientific track: computer science, mathematics, physics, chemistry and English (5-unit level)', 'GPA 87'],
    tech: [],
  },
];
