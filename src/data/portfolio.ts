export const personal = {
  name: 'Mahesh Maharjan',
  title: 'Full Stack Developer',
  tagline: 'React · TypeScript · Java · Laravel',
  location: 'Balaju, Kathmandu',
  phone: '9808023621',
  email: 'mah.dot98@gmail.com',
  github: 'https://github.com/mah-esh-arjan',
  linkedin: 'https://www.linkedin.com/in/mahesh-maharjan-a8b0a6267/',
  cv: '/Mahesh_Maharjan_CV.pdf',
  summary:
    'Full stack developer with nearly 3 years of experience building web applications with React, TypeScript, Laravel and Java. I currently build fintech dashboards, with a focus on forms, data-heavy tables, authentication and multilingual RTL interfaces.',
}

export const experiences: {
  company: string
  role: string
  period: string
  stack: string[]
  summary?: string
  groups: { title?: string; items: string[] }[]
}[] = [
  {
    company: 'First Fintech Corporation',
    role: 'Full Stack Developer',
    period: 'Jul 2025 – Present',
    stack: ['React', 'TypeScript', 'Java', 'Laravel', 'TanStack Query', 'Docker'],
    summary: 'Joined as a Laravel developer; now work mainly on the React frontend, with Java for CRUD APIs.',
    groups: [
      {
        title: 'Frontend',
        items: [
          'Built server-paginated tables with TanStack Table, including search and filtering.',
          'Managed API data fetching, caching and query invalidation with TanStack Query.',
          'Built forms with complex validation using React Hook Form and Zod.',
          'Built Arabic RTL layouts, dark theme, breadcrumbs and configuration-based translation.',
          'Built Laravel Blade screens with AJAX validation and Grid.js server-side search and pagination.',
        ],
      },
      {
        title: 'Security and performance',
        items: [
          'Implemented TOTP (Google Authenticator) and OTP login flows together with the backend team.',
          'Improved performance using code splitting, lazy loading, debouncing, throttling and database indexing.',
        ],
      },
      {
        title: 'Testing and delivery',
        items: [
          'Work in a monorepo; write tests that run in the Jenkins CI/CD pipeline.',
          'Gained hands-on exposure to Dockerfiles, Docker Compose, Nginx and serving images through a CDN.',
        ],
      },
    ],
  },
  {
    company: 'Trioplus Technology Pvt. Ltd',
    role: 'Full Stack Developer',
    period: 'Feb 2024 – May 2025',
    stack: ['Docker', 'Jenkins CI/CD'],
    summary: 'Built client websites, admin panels and MVPs, many of them for restaurant and travel businesses.',
    groups: [
      {
        title: 'Client websites',
        items: [
          'Built static landing pages for restaurant and travel clients.',
          'Built MVPs from Figma prototypes and client specifications, and maintained existing codebases.',
        ],
      },
      {
        title: 'Admin panels and features',
        items: [
          'Built admin panels.',
          'Integrated the eSewa and Khalti payment gateways.',
          'Built a shopping cart with persistent state, and SMTP (Gmail) email delivery for forms.',
        ],
      },
      {
        title: 'Delivery',
        items: ['Helped the DevOps team create Docker images and YAML files for Jenkins CI/CD.'],
      },
    ],
  },
  {
    company: 'Trioplus Technology Pvt. Ltd',
    role: 'Intern',
    period: 'Apr 2023 – Jul 2023',
    stack: ['Bootstrap', 'Tailwind CSS', 'jQuery', 'Postman'],
    groups: [
      {
        items: [
          'Built responsive pages with media queries, Bootstrap and Tailwind CSS.',
          'Created MVC-pattern APIs and connected them to the frontend with AJAX/jQuery, testing with Postman.',
        ],
      },
    ],
  },
]

export const projects: {
  name: string
  kind: string
  desc: string
  image: string
  url?: string
  note?: string
}[] = [
  { name: 'Hakka Fresh', desc: 'Restaurant website with a menu, gallery and online ordering.', kind: 'Restaurant', url: 'https://hakkafresh.ca', image: '/work/hakkafresh.jpg' },
  { name: 'Black Eye Journeys', desc: 'Travel agency website covering tours, ticketing and visas.', kind: 'Travel agency', url: 'https://blackeyetravel.com/', image: '/work/blackeye.jpg' },
  { name: 'Digo Urja Bikas', desc: 'Company website with projects, a gallery and public notices.', kind: 'Hydropower', url: 'https://digourja.com.np/', image: '/work/digourja.jpg' },
  { name: 'Trioplus', desc: 'Company website presenting services, portfolio and team.', kind: 'IT services', url: 'https://trioplustechnology.com/', image: '/work/trioplus.jpg' },
  { name: 'Fintech dashboard', kind: 'Fintech', desc: 'Admin dashboard with Arabic RTL layouts, server-paginated tables, validated forms and TOTP/OTP login.', note: 'First Fintech Corporation', image: '/work/FintechDashboard.png' },
  { name: 'Education consultancy', kind: 'Study abroad', desc: 'Consultancy website covering destinations, universities, courses and test preparation.', note: 'Work in progress', image: '/work/consultancy.png' },
]

export const skills = {
  Languages: ['TypeScript', 'JavaScript', 'PHP', 'Java', 'SQL'],
  Frontend: ['React', 'React Router', 'Redux', 'TanStack Query', 'TanStack Table', 'React Hook Form', 'Zod', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
  Backend: ['Laravel', 'Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'MySQL'],
  'DevOps and tools': ['Docker', 'Docker Compose', 'Nginx', 'Jenkins CI/CD', 'CDN', 'Git', 'GitHub', 'Bitbucket', 'Postman', 'Swagger'],
}

export const learning = ['Microservices', 'k3s and Ingress', 'OpenFeign', 'Apache Kafka', 'Asynchronous communication']

export const education = {
  school: 'Softwarica College (Coventry University)',
  degree: 'BSc (Hons) Computing',
  period: 'Sep 2020 – Nov 2023',
}
