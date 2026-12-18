// All editable portfolio content lives here.
export const profile = {
  name: 'Mayank Surati',
  initials: 'MS',
  title: 'Software Engineer · Laravel & PHP Developer',
  tagline: 'Building resilient APIs, third-party integrations, and high-performance backend systems for real-world products.',
  exploring: 'Expanding into ReactJS, modern full-stack architecture, and AI-assisted engineering workflows.',
  availability: 'Available for opportunities',
  location: 'Surat, Gujarat, India',
  email: 'mayanksurati56@gmail.com',
  phone: '+91 89808 54241',
  phoneHref: '+918980854241',
  github: '', // Add your GitHub profile URL when ready
  linkedin: 'https://www.linkedin.com/in/mayank-surati-5470a3145/',
  photo: '', // Optional: set to '/images/profile.webp' when adding a portrait photo
  resume: `${import.meta.env.BASE_URL}Mayank_Surati_Resume.pdf`,
}

export const stats = [
  { value: '5+', label: 'Years experience' },
  { value: 'API', label: 'Integration focus' },
  { value: '2018', label: 'B.Tech in IT' },
  { value: '3', label: 'Spoken languages' },
]

export const about = [
  'Backend Software Engineer with 5+ years of experience designing scalable web applications, RESTful APIs, third-party integrations, and optimized MySQL systems.',
  'My work in product-based companies spans Laravel architecture, authentication, webhooks, queues, scheduled jobs, data warehouse sync, and production support. When an order fails to sync or a total is off by a rounding step, I trace the problem end-to-end and ship the fix.',
  'Alongside deep PHP & Laravel engineering, I am expanding into ReactJS and integrating AI developer tools into my daily workflow.',
]

export const skills = [
  {
    id: '01',
    group: 'PHP & Laravel',
    summary: 'MVC / APIs / AUTH / QUEUES / JOBS',
    items: [
      'PHP',
      'Laravel',
      'RESTful APIs',
      'API Authentication',
      'MVC Architecture',
      'Service & Repository Patterns',
      'Queue Jobs',
      'Cron Jobs',
      'Events & Notifications',
    ],
  },
  {
    id: '02',
    group: 'MySQL & Data',
    summary: 'SCHEMA / QUERY / OPTIMIZATION',
    items: [
      'MySQL',
      'Database Design',
      'Query Optimization',
      'Data Warehouse Integration',
      'Reporting Pipelines',
    ],
  },
  {
    id: '03',
    group: 'API Integrations',
    summary: 'FOODICS / DELIVERECT / WEBHOOKS',
    items: [
      'Foodics POS',
      'Deliverect',
      'Third-Party APIs',
      'Webhooks',
      'Order & Rounding Logic',
      'Retry Mechanisms',
    ],
  },
  {
    id: '04',
    group: 'Frontend Development',
    summary: 'JS / JQUERY / AJAX / HTML / CSS',
    items: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX'],
  },
  {
    id: '05',
    group: 'Cloud & Operations',
    summary: 'GIT / REDIS / AWS / DATADOG',
    items: ['Git', 'GitHub', 'Redis', 'AWS', 'Datadog', 'Postman', 'VS Code'],
  },
  {
    id: '06',
    group: 'React & AI Tools',
    summary: 'REACTJS / CLAUDE / CHATGPT / GEMINI',
    items: [
      'ReactJS (learning)',
      'Claude AI',
      'ChatGPT',
      'Gemini',
      'Prompt Engineering',
      'AI-Assisted Workflows',
    ],
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'UPayments',
    dates: '2020 — 2026',
    location: 'Product Engineering',
    summary: 'Developed enterprise PHP and Laravel applications, RESTful APIs, and third-party integrations. Optimized MySQL databases, improved performance, and delivered scalable business solutions.',
    points: [
      'Develop and maintain Laravel applications and RESTful APIs for web apps and third-party services.',
      'Integrate delivery platforms and POS systems, including Foodics and Deliverect, with reliable webhook order status sync.',
      'Maintain order and payment calculation logic, including integration-specific rounding methods.',
      'Integrate application data with data warehouses and optimize MySQL queries for production scale.',
      'Troubleshoot production issues, resolve client technical problems, and ship reporting features.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Doyenhub',
    dates: '2020',
    location: 'Web Applications',
    summary: 'Built scalable software applications and collaborated with cross-functional teams to deliver client projects on schedule.',
    points: [
      'Built and maintained database-driven backend modules in PHP and Laravel.',
      'Collaborated with frontend and QA teams to deliver features within tight project timelines.',
    ],
  },
  {
    role: 'Laravel Developer',
    company: 'Vaid Infotech',
    dates: '2019',
    location: 'E-Commerce & Web',
    summary: 'Enhanced products, categories, and promo codes. Optimized database queries, automated email notifications, and integrated Facebook and Google APIs.',
    points: [
      'Enhanced product catalog, category management, and promotional code engines.',
      'Optimized SQL queries, automated transactional email notifications, and integrated Facebook & Google APIs.',
    ],
  },
]

export const projects = [
  {
    id: '01',
    category: 'POS INTEGRATION',
    subtitle: 'Laravel · REST',
    art: 'pos',
    featured: true,
    name: 'Foodics POS & Deliverect',
    description: 'Order synchronization, product mapping, webhook processing, and integration-specific rounding calculations between POS and delivery platforms.',
    tech: ['PHP', 'Laravel', 'REST API', 'Webhooks'],
    features: [
      'OAuth/API authorization and two-way product catalog mapping',
      'Webhook-driven order creation and real-time status synchronization',
      'Multi-method rounding calculations to keep order totals exact',
    ],
    contribution: 'Architected POS integration flows, implemented authorization, status webhooks, and rounding logic, and resolved production API discrepancies.',
    github: '',
    demo: '',
  },
  {
    id: '02',
    category: 'DELIVERY NETWORK',
    subtitle: 'API · DATA',
    art: 'delivery',
    featured: true,
    name: 'Verdi · AllowMENA · Wiyak',
    description: 'Automated order synchronization, retry mechanisms, reporting pipelines, troubleshooting, and production support across delivery partners.',
    tech: ['Integrations', 'Retries', 'MySQL', 'Support'],
    features: [
      'Automated order dispatch and resilient retry queues on transient API errors',
      'Cross-platform status mapping and reconciliation reporting',
      'Production observability and rapid client issue resolution',
    ],
    contribution: 'Built partner API connectors, automated retry workflows, and diagnosed live webhook/order failures across multiple delivery networks.',
    github: '',
    demo: '',
  },
  {
    id: '03',
    category: 'HEALTHCARE',
    subtitle: 'Laravel · MySQL',
    art: 'calendar',
    featured: false,
    name: 'Appointment Management',
    description: 'End-to-end slot availability, booking, clinical notes, rescheduling, cancellation, and duplicate prevention workflows.',
    tech: ['Laravel', 'MySQL', 'Queues'],
    features: [
      'Conflict-free slot availability & duplicate booking prevention',
      'Rescheduling, cancellation policies, and automated reminders',
    ],
    contribution: 'Designed relational schema, booking validation rules, and queued notification jobs.',
    github: '',
    demo: '',
  },
  {
    id: '04',
    category: 'PET SERVICES',
    subtitle: 'Laravel · Commerce',
    art: 'pet',
    featured: false,
    name: 'ZuePet Platform',
    description: 'Online pet commerce and service platform covering pet food, grooming, daycare, pet park passes, and appointment booking.',
    tech: ['PHP', 'Laravel', 'Scheduling'],
    features: [
      'Pet food e-commerce alongside grooming, daycare, and park bookings',
      'Unified pet profiles and appointment schedule management',
    ],
    contribution: 'Developed service booking workflows, catalog enhancements, and backend order management.',
    github: '',
    demo: '',
  },
  {
    id: '05',
    category: 'BACKGROUND JOBS',
    subtitle: 'Automation · Cron',
    art: 'queue',
    featured: false,
    name: 'Jobs & Processing',
    description: 'Asynchronous invoice generation, email delivery, and data export workers with scheduled notifications and monitoring.',
    tech: ['Queues', 'Cron', 'Redis'],
    features: [
      'Background invoice & CSV/Excel export pipelines without blocking requests',
      'Scheduled cron reminders and failure alerting',
    ],
    contribution: 'Implemented Laravel queue workers, scheduled commands, and job retry/alerting safeguards.',
    github: '',
    demo: '',
  },
]

export const services = [
  {
    title: 'Laravel Development',
    description: 'Building and maintaining scalable, well-structured Laravel applications.',
  },
  {
    title: 'REST API Development',
    description: 'Authenticated, versioned APIs that web, mobile, and partner systems can rely on.',
  },
  {
    title: 'Backend Architecture',
    description: 'MVC, service, and repository patterns for clean, testable, maintainable code.',
  },
  {
    title: 'Third-Party Integrations',
    description: 'Delivery platforms, POS systems, webhooks, payment flows, and data warehouses.',
  },
  {
    title: 'Database Optimization',
    description: 'MySQL schema design, indexing strategies, and slow-query tuning.',
  },
  {
    title: 'Web Application Development',
    description: 'End-to-end database-driven business portals, dashboards, and admin tools.',
  },
  {
    title: 'Technical Support & Debugging',
    description: 'Tracing production webhook/sync issues and resolving live client problems fast.',
  },
]

export const learning = [
  'ReactJS',
  'Modern JavaScript (ES2024+)',
  'Full-Stack Architecture',
  'AI Development Tools',
  'AI-Assisted Coding',
  'Prompt Engineering',
]

export const education = [
  {
    tag: '2018 / DEGREE',
    title: 'Bachelor of Technology in Information Technology',
    subtitle: 'Uka Tarsadia University — Bardoli, Gujarat',
  },
  {
    tag: 'LANGUAGES',
    title: 'English · Hindi · Gujarati',
    subtitle: 'Professional communication, technical documentation, and client collaboration',
  },
]

export const nav = [
  ['about', 'About'],
  ['skills', 'Expertise'],
  ['experience', 'Experience'],
  ['projects', 'Work'],
  ['services', 'Services'],
  ['contact', 'Contact'],
]
