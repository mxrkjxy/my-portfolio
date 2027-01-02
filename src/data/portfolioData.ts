export type NavSectionKey =
  | 'new'
  | 'profile'
  | 'experience'
  | 'services'
  | 'tools'
  | 'projects'
  | 'contact';

export interface NavItem {
  id: NavSectionKey;
  href: string;
  label: string;
  icon: string;
  tooltip?: string;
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

export interface HeroFocusArea {
  label: string;
  href: string;
  navSection: NavSectionKey;
}

export interface ExperienceRole {
  id: string;
  title: string;
  period: string;
  startMonth: string;
  endMonth?: string;
  isCurrent?: boolean;
  highlights: string[];
  recognition?: string;
}

export interface ExperienceCompany {
  id: string;
  name: string;
  location?: string;
  arrangement?: string;
  period: string;
  startMonth: string;
  endMonth?: string;
  isCurrent?: boolean;
  roles: ExperienceRole[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  date: string;
  award?: string;
}

/* ==========================================================================
   SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO TEXT CONTENT
   Edit any copy, label, link, or list below to update the entire site.
   ========================================================================== */

export const SITE_META = {
  brandLetters: 'MJC',
  brandHomeAriaLabel: 'Mark Jay Cada — Welcome',
  skipToContentLabel: 'Skip to main content',
  firstName: 'Mark',
  fullName: 'Mark Jay Cada',
  roleTitle: 'Software Engineer',
  workSetup: 'Remote & Hybrid',
  resumeUrl: `${import.meta.env.BASE_URL}Mark-Jay-Cada-Resume.pdf`,
  resumeFilename: 'Mark-Jay-Cada-Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'new', href: import.meta.env.BASE_URL, label: 'New', icon: 'add', tooltip: 'New session' },
  { id: 'profile', href: '#profile', label: 'Profile', icon: 'person' },
  { id: 'experience', href: '#experience', label: 'Experience', icon: 'work' },
  { id: 'services', href: '#services', label: 'Services', icon: 'code' },
  { id: 'tools', href: '#tools', label: 'Tech Stack', icon: 'stack' },
  { id: 'projects', href: '#projects', label: 'Projects', icon: 'folder' },
  { id: 'contact', href: '#contact', label: 'Contact', icon: 'mail' },
];

export const KEEP_EXPLORING_CONTENT: {
  heading: string;
  ariaLabel: string;
  disclaimer: string;
  prompts: Record<Exclude<NavSectionKey, 'new'>, string>;
} = {
  heading: 'Keep exploring',
  ariaLabel: 'Keep exploring',
  disclaimer: `This isn't AI or a live model talking. Everything here was written by a real human, ${SITE_META.firstName}.`,
  prompts: {
    profile: `Tell me more about ${SITE_META.firstName}'s background`,
    experience: `Walk me through ${SITE_META.firstName}'s work experience`,
    services: `What kind of engineering work does ${SITE_META.firstName} do?`,
    tools: `What technologies and tools does ${SITE_META.firstName} use?`,
    projects: `What projects has ${SITE_META.firstName} worked on?`,
    contact: `How can I get in touch with ${SITE_META.firstName}?`,
  },
};

export const TRACKED_SECTIONS: { id: string; nav: NavSectionKey }[] = [
  { id: 'profile', nav: 'profile' },
  { id: 'experience', nav: 'experience' },
  { id: 'services', nav: 'services' },
  { id: 'tools', nav: 'tools' },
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

export const SIDEBAR_CONTENT = {
  quickLinksLabel: 'Quick links',
  collapseLabel: 'Collapse sidebar',
  expandLabel: 'Expand sidebar',
  openMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
  connectLabel: "Let's Connect",
  resumeLabel: 'Download Resume',
  linkedinLabel: 'LinkedIn',
  githubLabel: 'GitHub',
  avatarInitial: 'M',
};

export interface NewPageTab {
  id: 'overview' | 'focus';
  label: string;
  icon: string;
  summary: string;
  panelHeading: string;
  bullets?: string[];
  links?: HeroFocusArea[];
}

export const NEW_PAGE_CONTENT = {
  heading: `Hi, I'm ${SITE_META.firstName}`,
  subtitle: SITE_META.roleTitle,
  locationNote: 'Based in the Philippines · Open to remote & hybrid engineering roles',
  locationShort: 'Philippines · Remote & Hybrid',
  promptText: KEEP_EXPLORING_CONTENT.prompts.profile,
  promptTarget: 'profile' as NavSectionKey,
  sendHintLabel: 'Press Enter or send to explore',
  prompts: [
    { target: 'profile', text: KEEP_EXPLORING_CONTENT.prompts.profile },
    { target: 'experience', text: KEEP_EXPLORING_CONTENT.prompts.experience },
    { target: 'services', text: KEEP_EXPLORING_CONTENT.prompts.services },
    { target: 'tools', text: KEEP_EXPLORING_CONTENT.prompts.tools },
    { target: 'projects', text: KEEP_EXPLORING_CONTENT.prompts.projects },
    { target: 'contact', text: KEEP_EXPLORING_CONTENT.prompts.contact },
  ] satisfies { target: NavSectionKey; text: string }[],
  primaryCtaLabel: "Let's Connect",
  primaryCtaHref: '#contact',
  secondaryCtaLabel: 'Download Resume',
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'code',
      summary: '5+ years building React, Redux, and TypeScript apps.',
      panelHeading: 'At a glance:',
      bullets: [
        'Building reliable web applications and modernizing enterprise e-commerce platforms.',
        'Modernizes legacy architectures and contributes to AI-assisted feature delivery.',
        'Expanding from front-end engineering into full-stack systems.',
      ],
    },
    {
      id: 'focus',
      label: 'Focus',
      icon: 'layers',
      summary: 'Core focus across front-end craft and AI workflows.',
      panelHeading: 'Great for exploring:',
      links: [
        {
          label: 'Front-End Engineering',
          href: '#track-frontend-dev',
          navSection: 'services',
        },
        {
          label: 'Legacy Modernization',
          href: '#track-frontend-dev',
          navSection: 'services',
        },
        {
          label: 'AI-Assisted Delivery',
          href: '#track-engineering-delivery',
          navSection: 'services',
        },
      ] satisfies HeroFocusArea[],
    },
  ] satisfies NewPageTab[],
};

export const CORE_VALUES: CoreValue[] = [
  {
    icon: 'fact_check',
    title: 'Quality & Maintainability',
    description:
      'He writes clean, tested, readable code that reduces regressions and makes future changes safer for the team.',
  },
  {
    icon: 'architecture',
    title: 'Structured Problem-Solving',
    description:
      'He breaks complex UI and production issues into clear steps—from root-cause analysis to resilient fixes.',
  },
  {
    icon: 'forum',
    title: 'Clear Communication',
    description:
      'He keeps requirements, trade-offs, and progress transparent across engineering, QA, UX, and product teams.',
  },
  {
    icon: 'sync_alt',
    title: 'Adaptability',
    description:
      'He ramps up quickly on legacy codebases, evolving frameworks, and modern AI-assisted development workflows.',
  },
  {
    icon: 'trending_up',
    title: 'Continuous Growth',
    description:
      'He actively deepens his technical skills—progressing from front-end architecture toward full-stack systems.',
  },
];

export const PROFILE_CONTENT = {
  kicker: '// Profile',
  heading: 'Engineering craft with production discipline',
  prompts: {
    background: KEEP_EXPLORING_CONTENT.prompts.profile,
    values: 'What engineering values guide how he works?',
  },
  paragraphs: [
    `${SITE_META.firstName} is a software engineer with 5+ years of experience in front-end web development, focused on building and maintaining enterprise e-commerce platforms—partnering closely with UX, QA, back-end engineers, and business analysts to deliver reliable, user-friendly applications.`,
    'His core work centers on React, Redux, TypeScript, and modern CSS, including modernizing legacy Backbone.js and Marionette.js modules into reusable, maintainable component architectures.',
    'Alongside front-end delivery, he troubleshoots CI/CD pipelines, ships production hotfixes, mentors peers through code reviews and knowledge transfers, and contributes to Generative AI (GenAI) features across the AI Development Life Cycle (AIDLC).',
    "He's currently expanding into full-stack development with Node.js, Java, Spring Boot, and Next.js so he can contribute effectively across both client interfaces and back-end services.",
  ],
  closingNote:
    'He values thoughtful engineering, dependable execution, and long-term collaboration—leaving every codebase clearer and more resilient than he found it.',
  valuesKicker: '// Engineering Values',
  valuesHeading: 'How he works',
  valuesIntro: 'His work is guided by a few core engineering values:',
  values: CORE_VALUES,
};

export const EXPERIENCE_CONTENT = {
  kicker: '// Experience & Education',
  heading: 'Where I’ve built my foundation',
  prompts: {
    work: KEEP_EXPLORING_CONTENT.prompts.experience,
    education: 'What about his educational background?',
  },
  intros: {
    work: `${SITE_META.firstName} has built his engineering career at Infor PSSC, Inc., progressing from associate to software engineer:`,
    education: 'He earned his engineering degree in Manila, with scholarship recognition:',
  },
  recognitionLabel: 'Recognition',
  awardLabel: 'Award',
  showMoreLabel: 'Show more',
  showLessLabel: 'Show less',
  companies: [
    {
      id: 'infor-pssc',
      name: 'Infor PSSC, Inc.',
      location: 'Taguig, Philippines',
      arrangement: 'Full-time · Hybrid',
      period: 'January 2021 – Present',
      startMonth: '2021-01',
      isCurrent: true,
      roles: [
        {
          id: 'infor-se',
          title: 'Software Engineer',
          period: 'April 2022 – Present',
          startMonth: '2022-04',
          isCurrent: true,
          recognition: 'Rhythm Rockstar, Jan 2024',
          highlights: [
            'Develop and maintain enterprise e-commerce front-end features using React, Redux, and TypeScript.',
            'Modernized legacy Backbone.js and Marionette.js modules into reusable React and Redux components.',
            'Contribute to Generative AI (GenAI) feature delivery across the AI Development Life Cycle (AIDLC), leveraging Kiro and AI-assisted workflows.',
            'Troubleshoot CI/CD failures, coordinate production hotfixes, and resolve high-priority stability issues.',
            'Refactor shared utilities, guide peers on front-end best practices, and lead Knowledge Transfer sessions for new engineers.',
          ],
        },
        {
          id: 'infor-ase',
          title: 'Software Engineer, Associate',
          period: 'January 2021 – March 2022',
          startMonth: '2021-01',
          endMonth: '2022-03',
          highlights: [
            'Built and maintained web and mobile front-end features across the full SDLC, resolving UI, responsiveness, and browser-compatibility issues.',
            'Diagnosed production issues and shipped urgent hotfixes in collaboration with QA, backend, UX, and business analysts.',
            'Wrote front-end unit tests to reduce regressions and implemented custom client-specific theming.',
            'Supported code-lock release preparation, presented Proof of Concept (PoC) solutions, and contributed to code and Sprint Reviews.',
          ],
        },
      ],
    },
  ] satisfies ExperienceCompany[],
  education: [
    {
      degree: 'Bachelor of Science in Computer Engineering',
      institution: 'Polytechnic University of the Philippines',
      location: 'Manila, Philippines',
      date: 'June 2015 – September 2020',
      award: 'DOST-SEI JLSS Scholarship Grantee (2017–2020)',
    },
  ] satisfies EducationItem[],
};

export const FRONTEND_CAPABILITIES: ServiceCard[] = [
  {
    icon: 'code',
    title: 'Front-End & UI Engineering',
    items: [
      'Building responsive, accessible web interfaces with React, Redux, TypeScript, and modern CSS.',
      'Developing enterprise e-commerce features and integrating RESTful APIs.',
      'Optimizing cross-browser compatibility, mobile-first layouts, and WCAG accessibility.',
      'Implementing reusable component patterns and custom client-specific theming.',
    ],
  },
  {
    icon: 'autorenew',
    title: 'Legacy Modernization & Architecture',
    items: [
      'Migrating legacy Backbone.js, Marionette.js, and jQuery modules into React and Redux.',
      'Refactoring shared utilities and establishing maintainable front-end standards.',
      'Presenting Proof of Concept (PoC) solutions to evaluate technical trade-offs.',
      'Maintaining long-lived production codebases with clarity and minimal regression risk.',
    ],
  },
];

export const DELIVERY_CAPABILITIES: ServiceCard[] = [
  {
    icon: 'verified',
    title: 'Testing, Stability & Release Operations',
    items: [
      'Writing unit tests with Jest and React Testing Library to catch regressions early.',
      'Troubleshooting CI/CD pipeline failures and shipping urgent production hotfixes.',
      'Supporting code-lock release preparation and BrowserStack cross-browser validation.',
      'Participating actively in code reviews, Agile / Scrum ceremonies, and defect triage.',
    ],
  },
  {
    icon: 'auto_awesome',
    title: 'AI-Assisted Delivery & Mentorship',
    items: [
      'Contributing to Generative AI (GenAI) feature delivery across the AI Development Life Cycle (AIDLC).',
      'Leveraging Kiro, Cursor, GitHub Copilot, and Claude Code to accelerate development workflows.',
      'Guiding teammates on front-end best practices, debugging strategies, and code quality.',
      'Leading Knowledge Transfer (KT) sessions to onboard new engineers smoothly.',
    ],
  },
];

export const WHAT_I_DO_CONTENT = {
  kicker: '// Services',
  heading: 'Core software engineering focus areas',
  prompts: {
    overview: KEEP_EXPLORING_CONTENT.prompts.services,
    delivery: 'How does he handle testing, releases, and team collaboration?',
  },
  intros: {
    frontend: `With 5+ years of experience, ${SITE_META.firstName} focuses on building scalable web interfaces and modernizing legacy front-end systems:`,
    delivery:
      'Across both the SDLC and AIDLC, he emphasizes release stability, quality engineering, and AI-assisted delivery:',
  },
  tracks: [
    {
      id: 'track-frontend-dev',
      kicker: '// 01 · Front-End Development',
      title: 'Scalable interfaces & legacy modernization',
      meta: '5+ years experience',
      services: FRONTEND_CAPABILITIES,
    },
    {
      id: 'track-engineering-delivery',
      kicker: '// 02 · Delivery & Collaboration',
      title: 'Quality, release stability & AI workflows',
      meta: 'SDLC & AIDLC',
      services: DELIVERY_CAPABILITIES,
    },
  ] satisfies ServiceTrack[],
};

export const CURRENTLY_LEARNING: LearningItem[] = [
  { label: 'Java', highlighted: true },
  { label: 'Spring', highlighted: true },
  { label: 'Spring Boot', highlighted: true },
  { label: 'Full-stack architecture' },
  { label: 'AI-powered web applications' },
];

export const STACK_GROUPS: ToolGroup[] = [
  {
    label: 'Front-End',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3 / SCSS',
      'React',
      'Redux',
      'Next.js',
      'Angular',
      'Backbone.js',
      'Marionette.js',
      'jQuery',
      'Underscore.js',
      'Handlebars.js',
    ],
  },
  {
    label: 'Styling & UI',
    items: [
      'Tailwind CSS',
      'Sass / SCSS',
      'Bootstrap',
      'Responsive / Mobile-First Design',
      'WCAG Accessibility',
      'Figma',
    ],
  },
  {
    label: 'Back-End, APIs & Databases',
    items: [
      'Node.js',
      'Express.js',
      'Python',
      'REST APIs',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    label: 'Build, Testing & Quality',
    items: [
      'Vite',
      'Webpack',
      'Babel',
      'npm / yarn',
      'Gradle',
      'Maven',
      'ESLint',
      'Prettier',
      'Jest',
      'React Testing Library',
      'BrowserStack',
    ],
  },
  {
    label: 'DevOps, Platforms & Workflow',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Jenkins',
      'CI/CD Pipelines',
      'Docker',
      'Kubernetes',
      'Liferay DXP',
      'Bash / Shell',
      'Postman',
      'Jira',
      'Agile / Scrum',
    ],
  },
  {
    label: 'AI Tools & Workflows',
    items: [
      'Kiro',
      'GitHub Copilot',
      'Cursor',
      'Claude Code',
      'AIDLC',
      'Generative AI (GenAI)',
      'Prompt Engineering',
      'OpenAI API',
      'Gemini API',
    ],
  },
];

export const TOOLS_CONTENT = {
  kicker: '// Technical Stack',
  heading: 'Technologies & tools he works with',
  prompts: {
    stack: KEEP_EXPLORING_CONTENT.prompts.tools,
    learning: 'What is he currently learning and expanding into?',
  },
  stackIntro: `With 5+ years of web development experience, ${SITE_META.firstName} works across modern front-end frameworks, styling systems, testing and CI/CD tooling, and AI-assisted workflows:`,
  stackHeading: 'Software engineering stack',
  stackExperienceLabel: '5+ yrs web development',
  stackGroups: STACK_GROUPS,
  learningHeading: 'Currently learning & expanding into',
  learningItems: CURRENTLY_LEARNING,
  learningNote:
    'Alongside his front-end software engineering role, he is deepening his back-end and modern full-stack skills—bolded items mark his current primary focus:',
};

export const PROJECTS_CONTENT = {
  heading: 'Projects coming soon',
  prompt: KEEP_EXPLORING_CONTENT.prompts.projects,
  description: `${SITE_META.firstName}'s selected projects and engineering case studies are still being put together here, so there isn't anything ready to showcase just yet. In the meantime, feel free to explore his experience, tech stack, and more below.`,
};

export const CONTACT_INFO = {
  email: 'markjaycada.dev@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/markjaycada/',
  linkedinLabel: 'linkedin.com/in/markjaycada',
  linkedinShort: '/in/markjaycada',
  githubUrl: 'https://github.com/mxrkjxy',
  githubLabel: 'github.com/mxrkjxy',
  githubShort: '@mxrkjxy',
  location: 'Philippines',
  arrangement: 'Remote / Hybrid',
};

export const CONTACT_CONTENT = {
  kicker: "// Let's Connect",
  heading: "Let's build reliable software together.",
  paragraphs: [
    "I'm open to discussing software engineering roles, front-end and full-stack opportunities, or collaborating on impactful web products.",
    "If you're looking for an engineer who brings 5+ years of production experience, strong ownership, and a continuous-learning mindset, I'd love to hear from you.",
  ],
  closingLine: 'Feel free to reach out via email, LinkedIn, or GitHub.',
  ctaLabel: 'Get in Touch',
  detailsHeading: 'Contact Details',
  labels: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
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
    github: `GitHub: ${CONTACT_INFO.githubLabel}`,
    email: `Email: ${CONTACT_INFO.email}`,
  },
};

export const BACK_TO_TOP_CONTENT = {
  label: 'Back to top',
};
