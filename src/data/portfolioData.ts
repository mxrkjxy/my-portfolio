export type NavSectionKey = 'home' | 'my-story' | 'what-i-do' | 'my-work' | 'contact';

export interface NavItem {
  id: NavSectionKey;
  href: string;
  label: string;
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  items: string[];
}

export interface ServiceTrack {
  id: string;
  kicker: string;
  title: string;
  meta: string;
  services: ServiceCard[];
}

export interface ToolGroup {
  label: string;
  items: string[];
}

export interface LearningItem {
  label: string;
  highlighted?: boolean;
}

export interface ProjectItem {
  indexLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  href: string;
}

export interface QuickJumpTrack {
  href: string;
  navSection: NavSectionKey;
  icon: string;
  title: string;
  description: string;
  linkLabel: string;
}

/* ==========================================================================
   SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO TEXT CONTENT
   Edit any copy, label, link, or list below to update the entire site.
   ========================================================================== */

export const SITE_META = {
  brandLetters: 'MJC',
  brandHomeAriaLabel: 'Mark Jay Cada — Home',
  skipToContentLabel: 'Skip to main content',
  fullName: 'Mark Jay Cada',
  roleTitle: 'Software Engineer & Virtual Assistant',
  resumeUrl: `${import.meta.env.BASE_URL}Mark-Jay-Cada-Resume.pdf`,
  resumeFilename: 'Mark-Jay-Cada-Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'my-story', href: '#my-story', label: 'Profile' },
  { id: 'what-i-do', href: '#what-i-do', label: 'What I Do' },
  { id: 'my-work', href: '#my-work', label: 'My Work' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export const TRACKED_SECTIONS: { id: string; nav: NavSectionKey }[] = [
  { id: 'home', nav: 'home' },
  { id: 'my-story', nav: 'my-story' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export const HEADER_CONTENT = {
  primaryNavAriaLabel: 'Primary Navigation',
  mobileNavAriaLabel: 'Mobile Navigation',
  ctaLabel: "Let's Connect",
  ctaHref: '#contact',
  switchToDarkLabel: 'Switch to dark mode',
  switchToLightLabel: 'Switch to light mode',
  toggleMenuAriaLabel: 'Toggle navigation menu',
};

export const HERO_CONTENT = {
  greeting: "// Hi, I'm",
  firstName: 'Mark',
  subtitle: 'Front-end web development & dependable operations support.',
  description:
    "I'm a software engineer with 5+ years of front-end development experience. I help teams and business owners build reliable web interfaces and keep daily operations organized through accurate data entry, spreadsheets, and admin support.",
  primaryCtaLabel: "Let's Work Together",
  primaryCtaHref: '#contact',
  secondaryCtaLabel: 'Download Resume',
  locationNote: 'Based in the Philippines · Available for remote work',
  quickJumpTracks: [
    {
      href: '#track-web-dev',
      navSection: 'what-i-do',
      icon: 'code',
      title: 'Web Development',
      description: 'Front-end interfaces, e-commerce features, and ongoing site maintenance.',
      linkLabel: 'See dev services',
    },
    {
      href: '#track-ops-admin',
      navSection: 'what-i-do',
      icon: 'assignment',
      title: 'Operations & Admin',
      description: 'Accurate data entry, spreadsheet trackers, and day-to-day VA support.',
      linkLabel: 'See admin services',
    },
  ] satisfies QuickJumpTrack[],
};

export const CORE_VALUES: CoreValue[] = [
  {
    icon: 'fact_check',
    title: 'Accuracy',
    description:
      'I pay attention to details and aim to keep information organized and consistent.',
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

export const PROFILE_CONTENT = {
  kicker: '// Profile',
  heading: 'Software engineering craft, dependable support',
  paragraphs: [
    "As a software engineer with 5+ years of experience in front-end web development, I've focused on building and supporting e-commerce platforms—collaborating with teams to deliver reliable, user-friendly web applications.",
    "Through that work, I've built practical skills that carry well beyond code: attention to detail, structured problem-solving, documentation, task coordination, and clear communication.",
    "Alongside transitioning into full-stack development, I'm also exploring part-time General Virtual Assistant work where I can bring structure to day-to-day tasks, organize information, and help teams keep moving.",
    "I'm particularly interested in supporting founders, executives, and small businesses with administrative workflows, accurate data entry, and spreadsheet management.",
  ],
  closingNote:
    "Whether I'm contributing to a web product or supporting daily operations, I'm focused on building long-term working relationships through dependable work and a willingness to keep learning.",
  valuesKicker: '// How I Work',
  valuesHeading: 'Core working values',
  values: CORE_VALUES,
};

export const WEB_DEV_SERVICES: ServiceCard[] = [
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
];

export const OPS_ADMIN_SERVICES: ServiceCard[] = [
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
];

export const WHAT_I_DO_CONTENT = {
  kicker: '// What I Do',
  heading: 'Practical support for your operations and web products',
  tracks: [
    {
      id: 'track-web-dev',
      kicker: '// 01 · Web Development',
      title: 'Front-end engineering & site maintenance',
      meta: '5+ years experience',
      services: WEB_DEV_SERVICES,
    },
    {
      id: 'track-ops-admin',
      kicker: '// 02 · Operations & Admin',
      title: 'Data entry, spreadsheets & VA support',
      meta: 'Part-time',
      services: OPS_ADMIN_SERVICES,
    },
  ] satisfies ServiceTrack[],
  disclaimer:
    "My email and task-management samples are practice projects. I'm continuing to develop my administrative workflow and client-support skills.",
};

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
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3 / SCSS', 'Python'],
  },
  {
    label: 'Workflow & Engineering Practices',
    items: ['Jira', 'Agile / Scrum', 'Code Reviews', 'SDLC'],
  },
];

export const EXPANDABLE_STACK_GROUPS: ToolGroup[] = [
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

export const TOOLS_CONTENT = {
  kicker: '// Tools & Platforms',
  heading: 'Digital tools I work with',
  workspaceHeading: 'Workspace & Productivity',
  workspaceGroups: WORKSPACE_TOOL_GROUPS,
  learningHeading: 'Currently learning',
  learningItems: CURRENTLY_LEARNING,
  learningNote:
    'Self-learning bookkeeping and QuickBooks Online alongside my software development career. I am not advertising professional bookkeeping or bank reconciliation services yet.',
  stackHeading: 'Software engineering stack',
  stackExperienceLabel: '5+ yrs web development',
  coreCompetenciesLabel: 'Core competencies',
  coreCompetencies: CORE_COMPETENCIES,
  primaryStackGroups: PRIMARY_STACK_GROUPS,
  expandableStackGroups: EXPANDABLE_STACK_GROUPS,
  showLessLabel: 'Show less',
  getShowMoreLabel: (count: number) => `Show full stack (${count} more)`,
};

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    indexLabel: 'Project 01 · Google Docs',
    badge: 'SIMULATED PROJECT',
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
    indexLabel: 'Project 02 · Google Sheets',
    badge: 'SIMULATED PROJECT',
    title: 'Executive Task Tracker',
    subtitle: 'Administrative Organization & Spreadsheet Management · Google Sheets',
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

export const WORK_CONTENT = {
  kicker: '// My Work',
  heading: 'Sample projects',
  subtitle: 'Simulated work demonstrating how I structure communication and daily workflows.',
  demonstratedSkillsLabel: 'Demonstrated skills',
  viewProjectLabel: 'View Project',
  projects: SAMPLE_PROJECTS,
};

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

export const CONTACT_CONTENT = {
  kicker: "// Let's Connect",
  heading: "Let's build, organize, and move your work forward.",
  paragraphs: [
    "Whether you need a front-end engineer to build and maintain your web applications, or dependable support organizing information, spreadsheets, and day-to-day operations, I'd be happy to connect.",
    "I'm always open to learning about your product, understanding your workflow, and exploring how I can contribute.",
  ],
  closingLine: "Let's start a conversation.",
  ctaLabel: 'Get in Touch',
  detailsHeading: 'Contact Details',
  labels: {
    email: 'Email',
    linkedin: 'LinkedIn',
    location: 'Location',
    arrangement: 'Work arrangement',
    copyEmail: 'Copy email address',
    emailCopied: 'Email copied',
    emailCopiedTitle: 'Copied!',
  },
  info: CONTACT_INFO,
};

export const FOOTER_CONTENT = {
  navAriaLabel: 'Footer Navigation',
  tagline: SITE_META.roleTitle,
  copyrightOwner: SITE_META.brandLetters,
  copyrightText: 'All rights reserved.',
  socialAriaLabels: {
    linkedin: `LinkedIn: ${CONTACT_INFO.linkedinLabel}`,
    github: 'GitHub: github.com/mxrkjxy',
    email: `Email: ${CONTACT_INFO.email}`,
  },
};

export const BACK_TO_TOP_CONTENT = {
  label: 'Back to top',
};
