export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TrackQuickLink {
  href: string;
  icon: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface WorkingValue {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceCardItem {
  icon: string;
  title: string;
  points: string[];
}

export interface ToolGroup {
  label: string;
  items: Array<{
    name: string;
    accent?: boolean;
  }>;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface SampleProject {
  badge: string;
  meta: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  url: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'my-story', label: 'Profile', href: '#my-story' },
  { id: 'what-i-do', label: 'What I Do', href: '#what-i-do' },
  { id: 'my-work', label: 'My Work', href: '#my-work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TRACKED_SECTIONS: Array<{ id: string; nav: string }> = [
  { id: 'home', nav: 'home' },
  { id: 'my-story', nav: 'my-story' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export const TRACK_QUICK_LINKS: TrackQuickLink[] = [
  {
    href: '#track-web-dev',
    icon: 'code',
    title: 'Web Development',
    description:
      'Front-end interfaces, e-commerce features, and ongoing site maintenance.',
    ctaLabel: 'See dev services',
  },
  {
    href: '#track-ops-admin',
    icon: 'assignment',
    title: 'Operations & Admin',
    description:
      'Accurate data entry, spreadsheet trackers, and day-to-day VA support.',
    ctaLabel: 'See admin services',
  },
];

export const PROFILE_PARAGRAPHS: string[] = [
  "As a software engineer with 5+ years of experience in front-end web development, I've focused on building and supporting e-commerce platforms—collaborating with teams to deliver reliable, user-friendly web applications.",
  "Through that work, I've built practical skills that carry well beyond code: attention to detail, structured problem-solving, documentation, task coordination, and clear communication.",
  "Alongside transitioning into full-stack development, I'm also exploring part-time General Virtual Assistant work where I can bring structure to day-to-day tasks, organize information, and help teams keep moving.",
  "I'm particularly interested in supporting founders, executives, and small businesses with administrative workflows, accurate data entry, and spreadsheet management.",
];

export const WORKING_VALUES: WorkingValue[] = [
  {
    icon: 'fact_check',
    title: 'Accuracy',
    description:
      'I pay attention to details and aim to keep information organized and consistent.',
  },
  {
    icon: 'folder_open',
    title: 'Organization',
    description:
      'I value clear records, structured documents, and manageable workflows.',
  },
  {
    icon: 'forum',
    title: 'Communication',
    description:
      'I believe in providing clear updates, asking questions when something is unclear, and keeping expectations aligned.',
  },
  {
    icon: 'sync_alt',
    title: 'Adaptability',
    description: "I'm comfortable learning new tools and processes.",
  },
  {
    icon: 'trending_up',
    title: 'Continuous improvement',
    description:
      'I take time to practice, learn, and improve the quality of my work.',
  },
];

export const WEB_DEV_SERVICES: ServiceCardItem[] = [
  {
    icon: 'code',
    title: 'Front-End & Web Development',
    points: [
      'Building responsive, accessible web interfaces with React, TypeScript, and modern CSS.',
      'Developing e-commerce features and integrating RESTful APIs.',
      'Optimizing cross-browser compatibility and mobile-first layouts.',
      'Writing unit tests with Jest and React Testing Library.',
    ],
  },
  {
    icon: 'build',
    title: 'Website Maintenance & Modernization',
    points: [
      'Maintaining production web applications and resolving front-end bugs.',
      'Modernizing legacy codebases into clean, maintainable patterns.',
      'Supporting CI/CD deployments, code reviews, and Agile workflows.',
      'Assisting with AI-enabled feature development and workflow automation.',
    ],
  },
];

export const OPS_ADMIN_SERVICES: ServiceCardItem[] = [
  {
    icon: 'dataset',
    title: 'Data Entry & Information Management',
    points: [
      'Entering and updating information in spreadsheets.',
      'Organizing records into structured tables.',
      'Sorting and filtering data.',
      'Maintaining consistent and readable records.',
    ],
  },
  {
    icon: 'table_chart',
    title: 'Spreadsheet Management',
    points: [
      'Creating and maintaining simple trackers.',
      'Organizing data using filters and dropdown lists.',
      'Using basic Excel and Google Sheets formulas.',
      'Maintaining personal or business expense-tracking templates.',
    ],
  },
  {
    icon: 'assignment',
    title: 'Administrative Support',
    points: [
      'Organizing digital files and folders.',
      'Formatting and maintaining documents.',
      'Managing document sharing and access permissions.',
      'Preparing organized task lists and progress trackers.',
      'Providing task updates and coordinating information.',
    ],
  },
  {
    icon: 'mail',
    title: 'Communication Support',
    points: [
      'Drafting and organizing professional email correspondence.',
      'Preparing clear written updates.',
      'Communicating task progress and requesting clarification when needed.',
    ],
  },
];

export const WORKSPACE_TOOL_GROUPS: ToolGroup[] = [
  {
    label: 'Google Workspace',
    items: [
      { name: 'Docs' },
      { name: 'Sheets' },
      { name: 'Gmail' },
      { name: 'Drive' },
    ],
  },
  {
    label: 'Microsoft Office',
    items: [
      { name: 'Word' },
      { name: 'Excel' },
      { name: 'PowerPoint' },
      { name: 'Outlook' },
    ],
  },
  {
    label: 'Design & AI Assistants',
    items: [
      { name: 'Figma' },
      { name: 'Canva' },
      { name: 'ChatGPT' },
      { name: 'Claude' },
      { name: 'Gemini' },
    ],
  },
];

export const CURRENTLY_LEARNING_ITEMS: Array<{ name: string; accent?: boolean }> = [
  { name: 'Java' },
  { name: 'Spring' },
  { name: 'Spring Boot' },
  { name: 'Next.js' },
  { name: 'Bookkeeping fundamentals', accent: true },
  { name: 'QuickBooks Online', accent: true },
  { name: 'Advanced spreadsheet functions and reporting' },
  { name: 'Additional administrative workflows' },
];

export const CORE_COMPETENCIES: string[] = [
  'Front-End Development',
  'Full-Stack Development',
  'E-Commerce Applications',
  'Legacy Modernization',
  'Production Support',
  'Unit Testing',
];

export const PRIMARY_STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'Languages',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3 / SCSS',
      'Python',
    ],
  },
  {
    title: 'Workflow & Engineering Practices',
    items: ['Jira', 'Agile / Scrum', 'Code Reviews', 'SDLC'],
  },
];

export const EXPANDABLE_STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'Front-End',
    items: [
      'React',
      'Redux',
      'Angular',
      'Backbone.js',
      'Marionette.js',
      'jQuery',
      'Underscore.js',
      'Handlebars.js',
    ],
  },
  {
    title: 'Back-End, APIs & Testing',
    items: [
      'Node.js',
      'RESTful APIs',
      'Firebase',
      'Postman',
      'Jest',
      'React Testing Library',
      'BrowserStack',
    ],
  },
  {
    title: 'Build & Package',
    items: [
      'npm / yarn',
      'Vite',
      'Webpack',
      'Babel',
      'Gradle',
      'Maven',
      'ESLint',
      'Prettier',
    ],
  },
  {
    title: 'DevOps & Platforms',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Jenkins',
      'CI/CD Pipelines',
      'Liferay DXP',
      'Bash / Shell scripting',
    ],
  },
  {
    title: 'Styling & UI',
    items: [
      'Tailwind CSS',
      'Sass / SCSS',
      'Bootstrap',
      'Responsive / Mobile-First Design',
      'Web Accessibility (WCAG)',
      'Cross-Browser Compatibility',
    ],
  },
  {
    title: 'AI & Development Practices',
    items: [
      'Kiro',
      'AIDLC (AI Development Life Cycle)',
      'Generative AI (GenAI)',
      'AI-assisted coding & feature development',
    ],
  },
];

export const SAMPLE_PROJECTS: SampleProject[] = [
  {
    badge: 'SIMULATED PROJECT',
    meta: 'Project 01 · Google Docs',
    title: 'Professional Client Email',
    subtitle: 'Administrative Communication · Google Docs',
    description:
      'A simulated executive email rescheduling a prospective partner meeting—written to be clear, courteous, and concise.',
    skills: [
      'Professional email structure & tone.',
      'Courteous meeting rescheduling.',
      'Clear scheduling details.',
    ],
    url: 'https://docs.google.com/document/d/1oBc1odR9aZis8N7-lKro0CA1DWlu2Vr1ebVf_BPULqw/edit?usp=sharing',
  },
  {
    badge: 'SIMULATED PROJECT',
    meta: 'Project 02 · Google Sheets',
    title: 'Executive Task Tracker',
    subtitle:
      'Administrative Organization & Spreadsheet Management · Google Sheets',
    description:
      'A simulated task tracker built in Google Sheets with structured columns, dropdowns, and color-coded statuses.',
    skills: [
      'Task, priority, and due-date tracking.',
      'Dropdown menus & color-coded status labels.',
      'Consistent data entry & organization.',
    ],
    url: 'https://docs.google.com/spreadsheets/d/1u-pp5YTXUYw99N5slRvsZIcV-8-bFBvIjQguLl6jEp4/edit?usp=sharing',
  },
];

export const CONTACT_INFO = {
  email: 'markjaycada.va@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/markjaycada/',
  linkedinLabel: 'linkedin.com/in/markjaycada',
  linkedinShort: '/in/markjaycada',
  githubUrl: 'https://github.com/mxrkjxy',
  githubShort: '@mxrkjxy',
  location: 'Philippines',
  arrangement: 'Remote',
};

export const FAVICON_LIGHT =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBmYXZpY29uIj4KICA8c3R5bGU+CiAgICAuZmF2aWNvbi1iZyB7IGZpbGw6ICNGQUY4RjQ7IHN0cm9rZTogI0U0RTJERTsgc3Ryb2tlLXdpZHRoOiAxLjU7IH0KICAgIC5mYXZpY29uLWJyYWNlcyB7IGZpbGw6ICNGMkI1NDQ7IH0KICAgIC5mYXZpY29uLW0geyBmaWxsOiAjMzAyMDMzOyB9CiAgICBAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKSB7CiAgICAgIC5mYXZpY29uLWJnIHsgZmlsbDogIzMwMjAzMzsgc3Ryb2tlOiAjNTM0MTU1OyB9CiAgICAgIC5mYXZpY29uLW0geyBmaWxsOiAjRkZGRkZGOyB9CiAgICB9CiAgPC9zdHlsZT4KICA8cmVjdCBjbGFzcz0iZmF2aWNvbi1iZyIgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoIGNsYXNzPSJmYXZpY29uLWJyYWNlcyIgZD0iTTM1OCAtMTU2UTMxMyAtMTU2IDI4NC41IC0xMjcuNVEyNTYgLTk5IDI1NiAtNTRWMjQ5UTI1NiAyNzggMjI5IDI3OEgxNjZWNDIySDIyOVEyNTYgNDIyIDI1NiA0NTFWNzU0UTI1NiA3OTkgMjg0LjUgODI3LjVRMzEzIDg1NiAzNTggODU2SDQ5MFY3MzZINDA5UTM4MiA3MzYgMzgyIDcwNlY0MzdRMzgyIDQwMyAzNjAuNSAzODEuMFEzMzkgMzU5IDMwNCAzNTlIMjk4VjM0MUgzMDRRMzM5IDM0MSAzNjAuNSAzMTkuMFEzODIgMjk3IDM4MiAyNjNWLTZRMzgyIC0zNiA0MDkgLTM2SDQ5MFYtMTU2WiIgLz4KICAgIDxwYXRoIGNsYXNzPSJmYXZpY29uLW0iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYxMiAwKSIgZD0iTTIyIDBWNzAwSDI1NEwyOTQgMTc0VjcySDMxOFYxNzRMMzU4IDcwMEg1OTBWMEg0NzBWNDY4TDQ4MiA2MjhINDU4TDQwNiAwSDIwOEwxNTQgNjI4SDEzMEwxNDIgNDY4VjBaIiAvPgogICAgPHBhdGggY2xhc3M9ImZhdmljb24tYnJhY2VzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjI0IDApIiBkPSJNMTIyIC0xNTZWLTM2SDIwM1EyMzAgLTM2IDIzMCAtNlYyNjNRMjMwIDI5NyAyNTEuNSAzMTkuMFEyNzMgMzQxIDMwOCAzNDFIMzE0VjM1OUgzMDhRMjczIDM1OSAyNTEuNSAzODEuMFEyMzAgNDAzIDIzMCA0MzdWNzA2UTIzMCA3MzYgMjAzIDczNkgxMjJWODU2SDI1NFEyOTkgODU2IDMyNy41IDgyNy41UTM1NiA3OTkgMzU2IDc1NFY0NTFRMzU2IDQyMiAzODMgNDIySDQ0NlYyNzhIMzgzUTM1NiAyNzggMzU2IDI0OVYtNTRRMzU2IC05OSAzMjcuNSAtMTI3LjVRMjk5IC0xNTYgMjU0IC0xNTZaIiAvPgogIDwvZz4KPC9zdmc+Cg==';

export const FAVICON_DARK =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBkYXJrIG1vZGUgZmF2aWNvbiI+CiAgPHJlY3QgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiBmaWxsPSIjMzAyMDMzIiBzdHJva2U9IiM1MzQxNTUiIHN0cm9rZS13aWR0aD0iMS41IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoIGZpbGw9IiNGMkI1NDQiIGQ9Ik0zNTggLTE1NlEzMTMgLTE1NiAyODQuNSAtMTI3LjVRMjU2IC05OSAyNTYgLTU0VjI0OVEyNTYgMjc4IDIyOSAyNzhIMTY2VjQyMkgyMjlRMjU2IDQyMiAyNTYgNDUxVjc1NFEyNTYgNzk5IDI4NC41IDgyNy41UTMxMyA4NTYgMzU4IDg1Nkg0OTBWNzM2SDQwOVEzODIgNzM2IDM4MiA3MDZWNDM3UTM4MiA0MDMgMzYwLjUgMzgxLjBRMzM5IDM1OSAzMDQgMzU5SDI5OFYzNDFIMzA0UTMzOSAzNDEgMzYwLjUgMzE5LjBRMzgyIDI5NyAzODIgMjYzVi02UTM4MiAtMzYgNDA5IC0zNkg0OTBWLTE1NloiIC8+CiAgICA8cGF0aCBmaWxsPSIjRkZGRkZGIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MTIgMCkiIGQ9Ik0yMiAwVjcwMEgyNTRMMjk0IDE3NFY3MkgzMThWMTc0TDM1OCA3MDBINTkwVjBINDcwVjQ2OEw0ODIgNjI4SDQ1OEw0MDYgMEgyMDhMMTU0IDYyOEgxMzBMMTQyIDQ2OFYwWiIgLz4KICAgIDxwYXRoIGZpbGw9IiNGMkI1NDQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyMjQgMCkiIGQ9Ik0xMjIgLTE1NlYtMzZIMjAzUTIzMCAtMzYgMjMwIC02VjI2M1EyMzAgMjk3IDI1MS41IDMxOS4wUTI3MyAzNDEgMzA4IDM0MUgzMTRWMzU5SDMwOFEyNzMgMzU5IDI1MS41IDM4MS4wUTIzMCA0MDMgMjMwIDQzN1Y3MDZRMjMwIDczNiAyMDMgNzM2SDEyMlY4NTZIMjU0UTI5OSA4NTYgMzI3LjUgODI3LjVRMzU2IDc5OSAzNTYgNzU0VjQ1MVEzNTYgNDIyIDM4MyA0MjJINDQ2VjI3OEgzODNRMzU2IDI3OCAzNTYgMjQ5Vi01NFEzNTYgLTk5IDMyNy41IC0xMjcuNVEyOTkgLTE1NiAyNTQgLTE1NloiIC8+CiAgPC9nPgo8L3N2Zz4K';
