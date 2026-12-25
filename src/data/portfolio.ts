export type NavSectionKey =
  | 'home'
  | 'my-story'
  | 'what-i-do'
  | 'my-work'
  | 'contact';

export interface NavItem {
  key: NavSectionKey;
  label: string;
  href: string;
}

export interface CoreValueItem {
  title: string;
  description: string;
  icon: 'fact_check' | 'folder_open' | 'forum' | 'sync_alt' | 'trending_up';
}

export interface ServiceCardItem {
  title: string;
  icon: 'code' | 'build' | 'dataset' | 'table_chart' | 'assignment' | 'mail';
  points: string[];
}

export interface ToolGroup {
  label: string;
  items: { name: string; highlighted?: boolean }[];
}

export interface SampleProject {
  meta: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  href: string;
}

export const RESUME_URL =
  'https://docs.google.com/document/d/1-zUH0E7i7YEXHNsI0QRmXnqel7RqsPy6aU1AXQl2cPo/edit?usp=sharing';

export const EMAIL_ADDRESS = 'markjaycada.va@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/markjaycada/';
export const GITHUB_URL = 'https://github.com/mxrkjxy';

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: 'Home', href: '#home' },
  { key: 'my-story', label: 'Profile', href: '#my-story' },
  { key: 'what-i-do', label: 'What I Do', href: '#what-i-do' },
  { key: 'my-work', label: 'My Work', href: '#my-work' },
  { key: 'contact', label: 'Contact', href: '#contact' },
];

export const TRACKED_SECTIONS: { id: string; nav: NavSectionKey }[] = [
  { id: 'home', nav: 'home' },
  { id: 'my-story', nav: 'my-story' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    title: 'Accuracy',
    description:
      'I pay attention to details and aim to keep information organized and consistent.',
    icon: 'fact_check',
  },
  {
    title: 'Organization',
    description:
      'I value clear records, structured documents, and manageable workflows.',
    icon: 'folder_open',
  },
  {
    title: 'Communication',
    description:
      'I believe in providing clear updates, asking questions when something is unclear, and keeping expectations aligned.',
    icon: 'forum',
  },
  {
    title: 'Adaptability',
    description: "I'm comfortable learning new tools and processes.",
    icon: 'sync_alt',
  },
  {
    title: 'Continuous improvement',
    description:
      'I take time to practice, learn, and improve the quality of my work.',
    icon: 'trending_up',
  },
];

export const WEB_DEV_SERVICES: ServiceCardItem[] = [
  {
    title: 'Front-End & Web Development',
    icon: 'code',
    points: [
      'Building responsive, accessible web interfaces with React, TypeScript, and modern CSS.',
      'Developing e-commerce features and integrating RESTful APIs.',
      'Optimizing cross-browser compatibility and mobile-first layouts.',
      'Writing unit tests with Jest and React Testing Library.',
    ],
  },
  {
    title: 'Website Maintenance & Modernization',
    icon: 'build',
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
    title: 'Data Entry & Information Management',
    icon: 'dataset',
    points: [
      'Entering and updating information in spreadsheets.',
      'Organizing records into structured tables.',
      'Sorting and filtering data.',
      'Maintaining consistent and readable records.',
    ],
  },
  {
    title: 'Spreadsheet Management',
    icon: 'table_chart',
    points: [
      'Creating and maintaining simple trackers.',
      'Organizing data using filters and dropdown lists.',
      'Using basic Excel and Google Sheets formulas.',
      'Maintaining personal or business expense-tracking templates.',
    ],
  },
  {
    title: 'Administrative Support',
    icon: 'assignment',
    points: [
      'Organizing digital files and folders.',
      'Formatting and maintaining documents.',
      'Managing document sharing and access permissions.',
      'Preparing organized task lists and progress trackers.',
      'Providing task updates and coordinating information.',
    ],
  },
  {
    title: 'Communication Support',
    icon: 'mail',
    points: [
      'Drafting and organizing professional email correspondence.',
      'Preparing clear written updates.',
      'Communicating task progress and requesting clarification when needed.',
    ],
  },
];

export const WORKSPACE_TOOLS: ToolGroup[] = [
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

export const CURRENTLY_LEARNING: { name: string; highlighted?: boolean }[] = [
  { name: 'Java' },
  { name: 'Spring' },
  { name: 'Spring Boot' },
  { name: 'Next.js' },
  { name: 'Bookkeeping fundamentals', highlighted: true },
  { name: 'QuickBooks Online', highlighted: true },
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

export const PRIMARY_STACK_GROUPS: ToolGroup[] = [
  {
    label: 'Languages',
    items: [
      { name: 'JavaScript (ES6+)' },
      { name: 'TypeScript' },
      { name: 'HTML5' },
      { name: 'CSS3 / SCSS' },
      { name: 'Python' },
    ],
  },
  {
    label: 'Workflow & Engineering Practices',
    items: [
      { name: 'Jira' },
      { name: 'Agile / Scrum' },
      { name: 'Code Reviews' },
      { name: 'SDLC' },
    ],
  },
];

export const EXPANDABLE_STACK_GROUPS: ToolGroup[] = [
  {
    label: 'Front-End',
    items: [
      { name: 'React' },
      { name: 'Redux' },
      { name: 'Angular' },
      { name: 'Backbone.js' },
      { name: 'Marionette.js' },
      { name: 'jQuery' },
      { name: 'Underscore.js' },
      { name: 'Handlebars.js' },
    ],
  },
  {
    label: 'Back-End, APIs & Testing',
    items: [
      { name: 'Node.js' },
      { name: 'RESTful APIs' },
      { name: 'Firebase' },
      { name: 'Postman' },
      { name: 'Jest' },
      { name: 'React Testing Library' },
      { name: 'BrowserStack' },
    ],
  },
  {
    label: 'Build & Package',
    items: [
      { name: 'npm / yarn' },
      { name: 'Vite' },
      { name: 'Webpack' },
      { name: 'Babel' },
      { name: 'Gradle' },
      { name: 'Maven' },
      { name: 'ESLint' },
      { name: 'Prettier' },
    ],
  },
  {
    label: 'DevOps & Platforms',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'GitLab' },
      { name: 'Jenkins' },
      { name: 'CI/CD Pipelines' },
      { name: 'Liferay DXP' },
      { name: 'Bash / Shell scripting' },
    ],
  },
  {
    label: 'Styling & UI',
    items: [
      { name: 'Tailwind CSS' },
      { name: 'Sass / SCSS' },
      { name: 'Bootstrap' },
      { name: 'Responsive / Mobile-First Design' },
      { name: 'Web Accessibility (WCAG)' },
      { name: 'Cross-Browser Compatibility' },
    ],
  },
  {
    label: 'AI & Development Practices',
    items: [
      { name: 'Kiro' },
      { name: 'AIDLC (AI Development Life Cycle)' },
      { name: 'Generative AI (GenAI)' },
      { name: 'AI-assisted coding & feature development' },
    ],
  },
];

export const SAMPLE_PROJECTS: SampleProject[] = [
  {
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
    href: 'https://docs.google.com/document/d/1oBc1odR9aZis8N7-lKro0CA1DWlu2Vr1ebVf_BPULqw/edit?usp=sharing',
  },
  {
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
    href: 'https://docs.google.com/spreadsheets/d/1u-pp5YTXUYw99N5slRvsZIcV-8-bFBvIjQguLl6jEp4/edit?usp=sharing',
  },
];
