export type NavSectionId = 'home' | 'my-story' | 'what-i-do' | 'my-work' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'my-story', label: 'Profile', href: '#my-story' },
  { id: 'what-i-do', label: 'What I Do', href: '#what-i-do' },
  { id: 'my-work', label: 'My Work', href: '#my-work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TRACKED_SECTIONS: { id: string; nav: NavSectionId }[] = [
  { id: 'home', nav: 'home' },
  { id: 'my-story', nav: 'my-story' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export type ValueIconName =
  | 'fact_check'
  | 'folder_open'
  | 'forum'
  | 'sync_alt'
  | 'trending_up';

export interface WorkingValue {
  icon: ValueIconName;
  title: string;
  description: string;
}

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

export type ServiceIconName =
  | 'code'
  | 'build'
  | 'dataset'
  | 'table_chart'
  | 'assignment'
  | 'mail';

export interface ServiceItem {
  icon: ServiceIconName;
  title: string;
  bullets: string[];
}

export interface ServiceTrack {
  id: string;
  kicker: string;
  heading: string;
  meta: string;
  services: ServiceItem[];
}

export const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: 'track-web-dev',
    kicker: '// 01 · Web Development',
    heading: 'Front-end engineering & site maintenance',
    meta: '5+ years experience',
    services: [
      {
        icon: 'code',
        title: 'Front-End & Web Development',
        bullets: [
          'Building responsive, accessible web interfaces with React, TypeScript, and modern CSS.',
          'Developing e-commerce features and integrating RESTful APIs.',
          'Optimizing cross-browser compatibility and mobile-first layouts.',
          'Writing unit tests with Jest and React Testing Library.',
        ],
      },
      {
        icon: 'build',
        title: 'Website Maintenance & Modernization',
        bullets: [
          'Maintaining production web applications and resolving front-end bugs.',
          'Modernizing legacy codebases into clean, maintainable patterns.',
          'Supporting CI/CD deployments, code reviews, and Agile workflows.',
          'Assisting with AI-enabled feature development and workflow automation.',
        ],
      },
    ],
  },
  {
    id: 'track-ops-admin',
    kicker: '// 02 · Operations & Admin',
    heading: 'Data entry, spreadsheets & VA support',
    meta: 'Part-time',
    services: [
      {
        icon: 'dataset',
        title: 'Data Entry & Information Management',
        bullets: [
          'Entering and updating information in spreadsheets.',
          'Organizing records into structured tables.',
          'Sorting and filtering data.',
          'Maintaining consistent and readable records.',
        ],
      },
      {
        icon: 'table_chart',
        title: 'Spreadsheet Management',
        bullets: [
          'Creating and maintaining simple trackers.',
          'Organizing data using filters and dropdown lists.',
          'Using basic Excel and Google Sheets formulas.',
          'Maintaining personal or business expense-tracking templates.',
        ],
      },
      {
        icon: 'assignment',
        title: 'Administrative Support',
        bullets: [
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
        bullets: [
          'Drafting and organizing professional email correspondence.',
          'Preparing clear written updates.',
          'Communicating task progress and requesting clarification when needed.',
        ],
      },
    ],
  },
];

export interface ToolGroup {
  label: string;
  items: string[];
}

export const WORKSPACE_TOOL_GROUPS: ToolGroup[] = [
  {
    label: 'Google Workspace',
    items: ['Docs', 'Sheets', 'Gmail', 'Drive'],
  },
  {
    label: 'Microsoft Office',
    items: ['Word', 'Excel', 'PowerPoint', 'Outlook'],
  },
  {
    label: 'Design & AI Assistants',
    items: ['Figma', 'Canva', 'ChatGPT', 'Claude', 'Gemini'],
  },
];

export interface LearningItem {
  label: string;
  highlighted?: boolean;
}

export const CURRENTLY_LEARNING: LearningItem[] = [
  { label: 'Java' },
  { label: 'Spring' },
  { label: 'Spring Boot' },
  { label: 'Next.js' },
  { label: 'Bookkeeping fundamentals', highlighted: true },
  { label: 'QuickBooks Online', highlighted: true },
  { label: 'Advanced spreadsheet functions and reporting' },
  { label: 'Additional administrative workflows' },
];

export const ENGINEERING_CORE_COMPETENCIES: string[] = [
  'Front-End Development',
  'Full-Stack Development',
  'E-Commerce Applications',
  'Legacy Modernization',
  'Production Support',
  'Unit Testing',
];

export const ENGINEERING_VISIBLE_GROUPS: ToolGroup[] = [
  {
    label: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3 / SCSS', 'Python'],
  },
  {
    label: 'Workflow & Engineering Practices',
    items: ['Jira', 'Agile / Scrum', 'Code Reviews', 'SDLC'],
  },
];

export const ENGINEERING_EXPANDABLE_GROUPS: ToolGroup[] = [
  {
    label: 'Front-End',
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
    label: 'Back-End, APIs & Testing',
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
    label: 'Build & Package',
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
    label: 'DevOps & Platforms',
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
    label: 'Styling & UI',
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
    label: 'AI & Development Practices',
    items: [
      'Kiro',
      'AIDLC (AI Development Life Cycle)',
      'Generative AI (GenAI)',
      'AI-assisted coding & feature development',
    ],
  },
];

export type ProjectPreviewType = 'email' | 'tracker';

export interface ProjectItem {
  id: string;
  badge: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  url: string;
  previewType: ProjectPreviewType;
}

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    badge: 'SIMULATED PROJECT',
    indexLabel: 'Project 01 · Google Docs',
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
    previewType: 'email',
  },
  {
    id: 'project-02',
    badge: 'SIMULATED PROJECT',
    indexLabel: 'Project 02 · Google Sheets',
    title: 'Executive Task Tracker',
    subtitle: 'Administrative Organization & Spreadsheet Management · Google Sheets',
    description:
      'A simulated task tracker built in Google Sheets with structured columns, dropdowns, and color-coded statuses.',
    skills: [
      'Task, priority, and due-date tracking.',
      'Dropdown menus & color-coded status labels.',
      'Consistent data entry & organization.',
    ],
    url: 'https://docs.google.com/spreadsheets/d/1u-pp5YTXUYw99N5slRvsZIcV-8-bFBvIjQguLl6jEp4/edit?usp=sharing',
    previewType: 'tracker',
  },
];

export interface TrackerRow {
  id: string;
  task: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Waiting';
  owner: string;
}

export const SIMULATED_TRACKER_ROWS: TrackerRow[] = [
  {
    id: 'TSK-01',
    task: 'Finalize Q2 partner meeting agenda & deck',
    category: 'Executive Support',
    priority: 'High',
    dueDate: '2026-04-14',
    status: 'Completed',
    owner: 'Mark Jay Cada',
  },
  {
    id: 'TSK-02',
    task: 'Update vendor contact sheet with new billing emails',
    category: 'Data Entry',
    priority: 'Medium',
    dueDate: '2026-04-16',
    status: 'In Progress',
    owner: 'Mark Jay Cada',
  },
  {
    id: 'TSK-03',
    task: 'Organize shared Drive folders for onboarding docs',
    category: 'Admin',
    priority: 'Medium',
    dueDate: '2026-04-18',
    status: 'Completed',
    owner: 'Mark Jay Cada',
  },
  {
    id: 'TSK-04',
    task: 'Send follow-up email to prospective partner (reschedule)',
    category: 'Communication',
    priority: 'High',
    dueDate: '2026-04-15',
    status: 'Waiting',
    owner: 'Mark Jay Cada',
  },
  {
    id: 'TSK-05',
    task: 'Compile monthly subscription expense tracker draft',
    category: 'Spreadsheets',
    priority: 'Low',
    dueDate: '2026-04-22',
    status: 'Pending',
    owner: 'Mark Jay Cada',
  },
];

export const CONTACT_INFO = {
  email: 'markjaycada.va@gmail.com',
  linkedinLabel: 'linkedin.com/in/markjaycada',
  linkedinHandle: '/in/markjaycada',
  linkedinUrl: 'https://www.linkedin.com/in/markjaycada/',
  githubHandle: '@mxrkjxy',
  githubUrl: 'https://github.com/mxrkjxy',
  location: 'Philippines',
  arrangement: 'Remote',
};

export const RESUME_SUMMARY = {
  name: 'Mark Jay Cada',
  headline: 'Software Engineer & General Virtual Assistant',
  location: 'Philippines (Remote)',
  email: 'markjaycada.va@gmail.com',
  linkedin: 'linkedin.com/in/markjaycada',
  github: 'github.com/mxrkjxy',
  summary:
    'Software engineer with 5+ years of front-end web development experience building and supporting e-commerce platforms. Bringing structured problem-solving, documentation discipline, and attention to detail to both modern web interfaces and part-time General Virtual Assistant operations support.',
  coreExperience: [
    '5+ years developing responsive, accessible e-commerce web interfaces with React, TypeScript, and modern CSS.',
    'Legacy codebase modernization (Backbone.js / Marionette.js / jQuery toward React & TypeScript patterns).',
    'Production support, cross-browser QA, unit testing with Jest and React Testing Library, and CI/CD pipelines.',
    'Structured data entry, spreadsheet trackers, digital file organization, and clear stakeholder communication.',
  ],
  skills: [
    {
      category: 'Front-End & Web',
      items: 'React, Redux, TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS, Tailwind CSS, Angular',
    },
    {
      category: 'APIs, Testing & Tools',
      items: 'Node.js, RESTful APIs, Firebase, Jest, React Testing Library, Git, Jenkins, Jira, Agile/Scrum',
    },
    {
      category: 'Operations & Admin',
      items: 'Google Workspace (Docs, Sheets, Gmail, Drive), Microsoft Office (Excel, Word, PowerPoint, Outlook), Figma, Canva',
    },
    {
      category: 'Currently Learning',
      items: 'Java, Spring, Spring Boot, Next.js, Bookkeeping fundamentals, QuickBooks Online',
    },
  ],
};
