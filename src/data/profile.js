// All editable content lives here. Text in [brackets] is a placeholder.
// Leave a link as '' until you have a real one: the site shows it as "not added".
export const profile = {
  name: 'Mayank Surati',
  title: 'Software Engineer | Laravel & PHP Developer',
  tagline: 'Building Scalable Web Applications, REST APIs & Modern Digital Solutions.',
  exploring: 'Currently Exploring ReactJS, AI Tools & Full-Stack Development.',
  location: 'Surat, Gujarat, India',
  email: '', // e.g. 'you@example.com'
  phone: '', // e.g. '+91 00000 00000'
  github: '', // full https:// URL
  linkedin: '', // full https:// URL
  photo: '/images/profile-placeholder.svg',
  resume: '/Mayank_Surati_Resume.pdf',
}

export const about = [
  'I am a Software Engineer with 5+ years of experience, focused on PHP and Laravel. I build web applications, REST APIs and the integrations that connect them to the rest of a business.',
  'My work in product-based companies covers backend architecture, delivery platform and data warehouse integrations, MySQL performance and production support. When an order fails to sync or a total is off by a rounding step, I trace the problem and fix it.',
  'I am now growing toward full-stack work by learning ReactJS and building AI tools into how I write software.',
]

export const skills = [
  { group: 'Backend', items: ['PHP', 'Laravel', 'RESTful API Development', 'API Authentication', 'MVC Architecture', 'Service & Repository Patterns', 'Third-Party API Integrations', 'Webhooks', 'Queue Jobs', 'Cron Jobs', 'Events & Notifications'] },
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX', 'ReactJS (learning)'] },
  { group: 'Database', items: ['MySQL', 'Database Design', 'Query Optimization', 'Data Warehouse Integration'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
  { group: 'AI & Emerging Technologies', items: ['AI-assisted coding', 'Claude AI', 'ChatGPT', 'AI-powered workflows', 'Prompt Engineering', 'AI productivity tools'] },
]

export const experience = [
  {
    role: '[Job Title]',
    company: '[Company Name]',
    dates: '[Start date] – [End date or Present]',
    points: [
      'Develop and maintain Laravel applications and REST APIs.',
      'Integrate delivery platforms and POS systems, including Foodics and Deliverect.',
      'Implement webhooks and order status synchronization.',
      'Maintain order and payment calculation and rounding logic.',
      'Integrate with data warehouses and optimize MySQL queries.',
      'Debug production issues, resolve client problems, and deliver reports and bug fixes.',
    ],
  },
  {
    role: '[Previous Job Title]',
    company: '[Previous Company Name]',
    dates: '[Start date] – [End date]',
    points: ['[Responsibility or contribution]', '[Responsibility or contribution]'],
  },
]

// image: put a file in public/images and set e.g. '/images/zuepet.webp'
const blank = { image: '', github: '', demo: '' }
export const projects = [
  { ...blank, name: 'Foodics POS Integration', description: 'Connects Foodics POS with delivery platforms and keeps order status and amounts in step.',
    tech: ['PHP', 'Laravel', 'REST APIs', 'Webhooks'],
    features: ['Authorization and API communication', 'Webhook-based status sync', 'Multiple rounding methods'],
    contribution: 'Integrated the POS, implemented authorization, status webhooks and rounding methods, and resolved API response and integration issues.' },
  { ...blank, name: 'Delivery Integration Platform', description: 'Order flow between delivery platforms, including Foodics and Deliverect.',
    tech: ['PHP', 'Laravel', 'REST APIs', 'Webhooks'],
    features: ['Order creation', 'Status synchronization', 'Third-party API integrations'],
    contribution: 'Developed API integrations and webhooks, managed order sync and troubleshot third-party issues.' },
  { ...blank, name: 'Zuepet', description: 'An online pet services platform for food, grooming, daycare and pet parks.',
    tech: ['[Technologies used]'],
    features: ['Pet food purchasing', 'Grooming, daycare and pet park services', 'Appointment scheduling and booking management'],
    contribution: '[Describe your contribution]' },
  ...['Verdi', 'Wiyak', 'Allowmena'].map((name) => ({ ...blank, name,
    description: '[Short project description]', tech: ['[Technologies used]'],
    features: ['[Key feature]'], contribution: '[Describe your contribution]' })),
]

export const services = [
  ['Laravel Development', 'Building and maintaining Laravel applications.'],
  ['REST API Development', 'Authenticated APIs that other systems can rely on.'],
  ['Backend Architecture', 'MVC, service and repository patterns for maintainable code.'],
  ['Third-Party Integrations', 'Delivery platforms, POS systems, webhooks and data warehouses.'],
  ['Database Optimization', 'MySQL schema design and query tuning.'],
  ['Web Application Development', 'Database-driven business applications.'],
  ['Technical Support & Debugging', 'Tracing production issues and resolving client problems.'],
]

export const learning = ['ReactJS', 'Modern JavaScript', 'Full-Stack Development', 'AI Development Tools', 'AI-assisted Coding', 'Prompt Engineering']

export const nav = [
  ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['services', 'Services'], ['learning', 'Learning'], ['contact', 'Contact'],
]
