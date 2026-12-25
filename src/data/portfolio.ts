export type NavSectionId = 'home' | 'my-story' | 'what-i-do' | 'my-work' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface CoreValue {
  icon: 'fact_check' | 'folder_open' | 'forum' | 'sync_alt' | 'trending_up';
  title: string;
  description: string;
}

export interface ServiceItem {
  icon: 'code' | 'build' | 'dataset' | 'table_chart' | 'assignment' | 'mail';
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

export interface ToolGroup {
  label: string;
  items: string[];
}

export interface LearningItem {
  label: string;
  highlighted?: boolean;
}

export interface ProjectItem {
  id: string;
  badge: string;
  meta: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  url: string;
}

export interface ContactDetail {
  icon: 'alternate_email' | 'link' | 'location_on' | 'schedule' | 'laptop_mac';
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export const RESUME_URL =
  'https://docs.google.com/document/d/1-zUH0E7i7YEXHNsI0QRmXnqel7RqsPy6aU1AXQl2cPo/edit?usp=sharing';

export const EMAIL_ADDRESS = 'markjaycada.va@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/markjaycada/';
export const GITHUB_URL = 'https://github.com/mxrkjxy';

export const FAVICON_LIGHT =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBmYXZpY29uIj4KICA8c3R5bGU+CiAgICAuZmF2aWNvbi1iZyB7CiAgICAgIGZpbGw6ICNGQUY4RjQ7CiAgICAgIHN0cm9rZTogI0U0RTJERTsKICAgICAgc3Ryb2tlLXdpZHRoOiAxLjU7CiAgICB9CiAgICAuZmF2aWNvbi1icmFjZXMgewogICAgICBmaWxsOiAjRjJCNTQ0OwogICAgfQogICAgLmZhdmljb24tbSB7CiAgICAgIGZpbGw6ICMzMDIwMzM7CiAgICB9CiAgICBAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKSB7CiAgICAgIC5mYXZpY29uLWJnIHsKICAgICAgICBmaWxsOiAjMzAyMDMzOwogICAgICAgIHN0cm9rZTogIzUzNDE1NTsKICAgICAgfQogICAgICAuZmF2aWNvbi1tIHsKICAgICAgICBmaWxsOiAjRkZGRkZGOwogICAgICB9CiAgICB9CiAgPC9zdHlsZT4KICA8cmVjdCBjbGFzcz0iZmF2aWNvbi1iZyIgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoCiAgICAgIGNsYXNzPSJmYXZpY29uLWJyYWNlcyIKICAgICAgZD0iTTM1OCAtMTU2UTMxMyAtMTU2IDI4NC41IC0xMjcuNVEyNTYgLTk5IDI1NiAtNTRWMjQ5UTI1NiAyNzggMjI5IDI3OEgxNjZWNDIySDIyOVEyNTYgNDIyIDI1NiA0NTFWNzU0UTI1NiA3OTkgMjg0LjUgODI3LjVRMzEzIDg1NiAzNTggODU2SDQ5MFY3MzZINDA5UTM4MiA3MzYgMzgyIDcwNlY0MzdRMzgyIDQwMyAzNjAuNSAzODEuMFEzMzkgMzU5IDMwNCAzNTlIMjk4VjM0MUgzMDRRMzM5IDM0MSAzNjAuNSAzMTkuMFEzODIgMjk3IDM4MiAyNjNWLTZRMzgyIC0zNiA0MDkgLTM2SDQ5MFYtMTU2WiIKICAgIC8+CiAgICA8cGF0aAogICAgICBjbGFzcz0iZmF2aWNvbi1tIgogICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MTIgMCkiCiAgICAgIGQ9Ik0yMiAwVjcwMEgyNTRMMjk0IDE3NFY3MkgzMThWMTc0TDM1OCA3MDBINTkwVjBINDcwVjQ2OEw0ODIgNjI4SDQ1OEw0MDYgMEgyMDhMMTU0IDYyOEgxMzBMMTQyIDQ2OFYwWiIKICAgIC8+CiAgICA8cGF0aAogICAgICBjbGFzcz0iZmF2aWNvbi1icmFjZXMiCiAgICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyMjQgMCkiCiAgICAgIGQ9Ik0xMjIgLTE1NlYtMzZIMjAzUTIzMCAtMzYgMjMwIC02VjI2M1EyMzAgMjk3IDI1MS41IDMxOS4wUTI3MyAzNDEgMzA4IDM0MUgzMTRWMzU5SDMwOFEyNzMgMzU5IDI1MS41IDM4MS4wUTIzMCA0MDMgMjMwIDQzN1Y3MDZRMjMwIDczNiAyMDMgNzM2SDEyMlY4NTZIMjU0UTI5OSA4NTYgMzI3LjUgODI3LjVRMzU2IDc5OSAzNTYgNzU0VjQ1MVEzNTYgNDIyIDM4MyA0MjJINDQ2VjI3OEgzODNRMzU2IDI3OCAzNTYgMjQ5Vi01NFEzNTYgLTk5IDMyNy41IC0xMjcuNVEyOTkgLTE1NiAyNTQgLTE1NloiCiAgICAvPgogIDwvZz4KPC9zdmc+Cg==';

export const FAVICON_DARK =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBkYXJrIG1vZGUgZmF2aWNvbiI+CiAgPHJlY3QgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiBmaWxsPSIjMzAyMDMzIiBzdHJva2U9IiM1MzQxNTUiIHN0cm9rZS13aWR0aD0iMS41IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoCiAgICAgIGZpbGw9IiNGMkI1NDQiCiAgICAgIGQ9Ik0zNTggLTE1NlEzMTMgLTE1NiAyODQuNSAtMTI3LjVRMjU2IC05OSAyNTYgLTU0VjI0OVEyNTYgMjc4IDIyOSAyNzhIMTY2VjQyMkgyMjlRMjU2IDQyMiAyNTYgNDUxVjc1NFEyNTYgNzk5IDI4NC41IDgyNy41UTMxMyA4NTYgMzU4IDg1Nkg0OTBWNzM2SDQwOVEzODIgNzM2IDM4MiA3MDZWNDM3UTM4MiA0MDMgMzYwLjUgMzgxLjBRMzM5IDM1OSAzMDQgMzU5SDI5OFYzNDFIMzA0UTMzOSAzNDEgMzYwLjUgMzE5LjBRMzgyIDI5NyAzODIgMjYzVi02UTM4MiAtMzYgNDA5IC0zNkg0OTBWLTE1NloiCiAgICAvPgogICAgPHBhdGgKICAgICAgZmlsbD0iI0ZGRkZGRiIKICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjEyIDApIgogICAgICBkPSJNMjIgMFY3MDBIMjU0TDI5NCAxNzRWNzJIMzE4VjE3NEwzNTggNzAwSDU5MFYwSDQ3MFY0NjhMNDgyIDYyOEg0NThMNDA2IDBIMjA4TDE1NCA2MjhIMTMwTDE0MiA0NjhWMFoiCiAgICAvPgogICAgPHBhdGgKICAgICAgZmlsbD0iI0YyQjU0NCIKICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIyNCAwKSIKICAgICAgZD0iTTEyMiAtMTU2Vi0zNkgyMDNRMjMwIC0zNiAyMzAgLTZWMjYzUTIzMCAyOTcgMjUxLjUgMzE5LjBRMjczIDM0MSAzMDggMzQxSDMxNFYzNTlIMzA4UTI3MyAzNTkgMjUxLjUgMzgxLjBRMjMwIDQwMyAyMzAgNDM3VjcwNlEyMzAgNzM2IDIwMyA3MzZIMTIyVjg1NkgyNTRRMjk5IDg1NiAzMjcuNSA4MjcuNVEzNTYgNzk5IDM1NiA3NTRWNDUxUTM1NiA0MjIgMzgzIDQyMkg0NDZWMjc4SDM4M1EzNTYgMjc4IDM1NiAyNDlWLTU0UTM1NiAtOTkgMzI3LjUgLTEyNy41UTI5OSAtMTU2IDI1NCAtMTU2WiIKICAgIC8+CiAgPC9nPgo8L3N2Zz4K';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'my-story', label: 'My Story', href: '#my-story' },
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

export const QUICK_TRACKS = [
  {
    href: '#track-web-dev',
    icon: 'code' as const,
    title: 'Web Development',
    description: 'Front-end interfaces, e-commerce features, and ongoing site maintenance.',
    cta: 'See dev services',
  },
  {
    href: '#track-ops-admin',
    icon: 'assignment' as const,
    title: 'Operations & Admin',
    description: 'Accurate data entry, spreadsheet trackers, and day-to-day VA support.',
    cta: 'See admin services',
  },
];

export const STORY_PARAGRAPHS = [
  "As a software engineer with 5+ years of experience in front-end web development, I've focused on building and supporting e-commerce platforms—collaborating with teams to deliver reliable, user-friendly web applications.",
  "Through that work, I've built practical skills that carry well beyond code: attention to detail, structured problem-solving, documentation, task coordination, and clear communication.",
  "Alongside transitioning into full-stack development, I'm also exploring part-time General Virtual Assistant work where I can bring structure to day-to-day tasks, organize information, and help teams keep moving.",
  "I'm particularly interested in supporting founders, executives, and small businesses with administrative workflows, accurate data entry, and spreadsheet management.",
];

export const STORY_CALLOUT =
  "Whether I'm contributing to a web product or supporting daily operations, I'm focused on building long-term working relationships through dependable work and a willingness to keep learning.";

export const CORE_VALUES: CoreValue[] = [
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
    meta: 'Part-time · 20–25 hrs/wk',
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

export const CORE_COMPETENCIES = [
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

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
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
    id: 'project-02',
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

export const CONTACT_DETAILS: ContactDetail[] = [
  {
    icon: 'alternate_email',
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
  },
  {
    icon: 'link',
    label: 'LinkedIn',
    value: 'linkedin.com/in/markjaycada',
    href: LINKEDIN_URL,
    external: true,
  },
  {
    icon: 'location_on',
    label: 'Location',
    value: 'Philippines',
  },
  {
    icon: 'schedule',
    label: 'Availability',
    value: '20–25 hours per week',
  },
  {
    icon: 'laptop_mac',
    label: 'Work arrangement',
    value: 'Remote',
  },
];
