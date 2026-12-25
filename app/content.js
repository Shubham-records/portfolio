// All the copy on the site lives here.

export const email = 'subhampal342@gmail.com';

export const links = [
  { label: 'GitHub', href: 'https://github.com/Shubham-records' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/shubham-kumar-pal-b30a45194' },
];

export const projects = [
  {
    id: 'eztrack',
    name: 'EZTRACK',
    kind: 'Gym management software',
    image: '/work/eztrack.webp',
    alt: 'EZTRACK home page',
    text: 'Many small gyms still run on a paper register. EZTRACK replaces it with one place for members, invoices, supplement sales, fee due dates and low stock alerts, and gives owners and staff their own level of access. Revolution Multi Gym was the first to run on it.',
    role: 'Product, design and development',
    stack: 'Next.js, FastAPI, Supabase, Claude Code',
    href: 'https://eztrack.pages.dev',
    linkLabel: 'Visit eztrack.pages.dev',
  },
  {
    id: 'hypecia',
    name: 'Hypecia Connect',
    kind: 'Company website',
    image: '/work/hypecia.webp',
    alt: 'Hypecia Connect home page',
    text: 'Hypecia supplies telecom infrastructure and AI security to large operators. The catalogue is wide, so the site is arranged to get a visitor to the right service and then to a call.',
    role: 'Design and development',
    stack: 'Next.js, GSAP',
    href: 'https://hypeciaconnect.com',
    linkLabel: 'Visit hypeciaconnect.com',
  },
  {
    id: 'datahulk',
    name: 'DataHulk',
    kind: 'Consulting and training website',
    image: '/work/datahulk.webp',
    alt: 'New DataHulk home page',
    text: 'A new site for Manoj Kumar’s AI consulting and corporate training. Each idea is explained with stacks of discs, drawn on canvas and moved by the scroll.',
    role: 'Design and development',
    stack: 'Astro, GSAP, Canvas',
    status: 'In progress',
  },
];

export const apps = [
  {
    name: 'API Request Tester',
    text: 'Test client APIs without leaving Odoo. It reads cURL commands, saves collections, and runs pre-request scripts and assertions.',
    href: 'https://apps.odoo.com/apps/modules/19.0/api_request_tester',
  },
  {
    name: 'Auto Image Compressor',
    text: 'Converts stored images to WebP in batches that survive worker timeouts. In a test on one image-heavy Odoo instance, storage dropped by about 80%.',
    href: 'https://apps.odoo.com/apps/modules/19.0/image_compressor',
  },
  {
    name: 'Data Leak Prevention',
    text: 'Masks personal data on the server, asks for a reason before revealing it, limits daily exports and watermarks the screen.',
    href: 'https://apps.odoo.com/apps/modules/19.0/dlp_data_shield',
  },
];

export const experience = [
  {
    period: 'Aug 2025 to now',
    title: 'Full Stack Developer, Odiware',
    points: [
      'Delivered a complete ERP for an international HVAC company: online shop, quotations, sales, projects, commissions, installer payments and invoices.',
      'Built a solar installation platform connected to government APIs, from the first application to installation tracking.',
      'Moved a client’s custom modules and data from Odoo 14 to Odoo 17 with matching record counts.',
      'Help teammates and interns with debugging and module design, and join client meetings to advise on scope and timelines.',
    ],
  },
  {
    period: 'Jan to Jul 2025',
    title: 'Full Stack Developer Intern, Odiware',
    points: ['Shipped fixes independently within two months and worked directly with clients by the fourth.'],
  },
  {
    period: '2022 to 2025',
    title: 'B.Tech in Computer Science, Satya Sai Engineering College',
    points: [],
  },
  {
    period: '2019 to 2022',
    title: 'Diploma in Electronics and Telecommunication, Mayurbhanj School of Engineering',
    points: [],
  },
];

export const skills = [
  { group: 'Backend', items: 'Python, Odoo, FastAPI, Flask, REST APIs' },
  { group: 'Frontend', items: 'JavaScript, React, Next.js, OWL, Tailwind CSS, GSAP' },
  { group: 'Data', items: 'PostgreSQL, Supabase, MongoDB, SQLAlchemy' },
  { group: 'Tools', items: 'Git, Figma, Linux, Cloudflare Pages, Render, Claude Code' },
];
