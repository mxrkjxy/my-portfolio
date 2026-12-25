export type NavSectionId = 'home' | 'my-story' | 'what-i-do' | 'my-work' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'my-story', label: 'My Story', href: '#my-story' },
  { id: 'what-i-do', label: 'What I Do', href: '#what-i-do' },
  { id: 'my-work', label: 'My Work', href: '#my-work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const RESUME_URL =
  'https://docs.google.com/document/d/1-zUH0E7i7YEXHNsI0QRmXnqel7RqsPy6aU1AXQl2cPo/edit?usp=sharing';

export const STORY_PARAGRAPHS: string[] = [
  "As a software engineer with 5+ years of experience in front-end web development, I've focused on building and supporting e-commerce platforms—collaborating with teams to deliver reliable, user-friendly web applications.",
  "Through that work, I've built practical skills that carry well beyond code: attention to detail, structured problem-solving, documentation, task coordination, and clear communication.",
  "Alongside transitioning into full-stack development, I'm also exploring part-time General Virtual Assistant work where I can bring structure to day-to-day tasks, organize information, and help teams keep moving.",
  "I'm particularly interested in supporting founders, executives, and small businesses with administrative workflows, accurate data entry, and spreadsheet management.",
];

export const STORY_HIGHLIGHT =
  "Whether I'm contributing to a web product or supporting daily operations, I'm focused on building long-term working relationships through dependable work and a willingness to keep learning.";

export interface WorkingValue {
  icon: 'fact_check' | 'folder_open' | 'forum' | 'sync_alt' | 'trending_up';
  title: string;
  description: string;
}

export const WORKING_VALUES: WorkingValue[] = [
  {
    icon: 'fact_check',
    title: 'Accuracy',
    description: 'I pay attention to details and aim to keep information organized and consistent.',
  },
  {
    icon: 'folder_open',
    title: 'Organization',
    description: 'I value clear records, structured documents, and manageable workflows.',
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
    description: 'I take time to practice, learn, and improve the quality of my work.',
  },
];

export interface ServiceCardData {
  icon: 'code' | 'build' | 'dataset' | 'table_chart' | 'assignment' | 'mail';
  title: string;
  items: string[];
}

export interface ServiceTrack {
  id: string;
  kicker: string;
  title: string;
  meta: string;
  cards: ServiceCardData[];
}

export const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: 'track-web-dev',
    kicker: '// 01 · Web Development',
    title: 'Front-end engineering & site maintenance',
    meta: '5+ years experience',
    cards: [
      {
        icon: 'code',
        title: 'Front-End & Web Development',
        items: [
          'Building responsive, accessible web interfaces with React, TypeScript, and modern CSS.',
          'Developing e-commerce features and integrating RESTful APIs.',
          'Optimizing cross-browser compatibility and mobile-first layouts.',
          'Writing unit tests with Jest and React Testing Library.',
        ],
      },
      {
        icon: 'build',
        title: 'Website Maintenance & Modernization',
        items: [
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
    title: 'Data entry, spreadsheets & VA support',
    meta: 'Part-time · 20–25 hrs/wk',
    cards: [
      {
        icon: 'dataset',
        title: 'Data Entry & Information Management',
        items: [
          'Entering and updating information in spreadsheets.',
          'Organizing records into structured tables.',
          'Sorting and filtering data.',
          'Maintaining consistent and readable records.',
        ],
      },
      {
        icon: 'table_chart',
        title: 'Spreadsheet Management',
        items: [
          'Creating and maintaining simple trackers.',
          'Organizing data using filters and dropdown lists.',
          'Using basic Excel and Google Sheets formulas.',
          'Maintaining personal or business expense-tracking templates.',
        ],
      },
      {
        icon: 'assignment',
        title: 'Administrative Support',
        items: [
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
        items: [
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

export const WORKSPACE_TOOLS: ToolGroup[] = [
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

export const LEARNING_ITEMS: LearningItem[] = [
  { label: 'Java' },
  { label: 'Spring' },
  { label: 'Spring Boot' },
  { label: 'Next.js' },
  { label: 'Bookkeeping fundamentals', highlighted: true },
  { label: 'QuickBooks Online', highlighted: true },
  { label: 'Advanced spreadsheet functions and reporting' },
  { label: 'Additional administrative workflows' },
];

export const CORE_COMPETENCIES: string[] = [
  'Front-End Development',
  'Full-Stack Development',
  'E-Commerce Applications',
  'Legacy Modernization',
  'Production Support',
  'Unit Testing',
];

export const ENGINEERING_STACK_GROUPS: ToolGroup[] = [
  {
    label: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3 / SCSS', 'Python'],
  },
  {
    label: 'Workflow & Engineering Practices',
    items: ['Jira', 'Agile / Scrum', 'Code Reviews', 'SDLC'],
  },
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
    items: ['npm / yarn', 'Vite', 'Webpack', 'Babel', 'Gradle', 'Maven', 'ESLint', 'Prettier'],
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

export interface ProjectItem {
  badge: string;
  meta: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  url: string;
}

export const SAMPLE_PROJECTS: ProjectItem[] = [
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
    subtitle: 'Administrative Organization & Spreadsheet Management · Google Sheets',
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
  availability: '20–25 hours per week',
  arrangement: 'Remote',
};
