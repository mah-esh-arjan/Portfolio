export const personal = {
  name: 'Mahesh Maharjan',
  title: 'Full Stack Developer',
  tagline: 'React · TypeScript · Laravel',
  location: 'Kathmandu, Balaju',
  phone: '9808023621',
  email: 'mah.dot98@gmail.com',
  summary:
    'Passionate Web Developer skilled in React, TypeScript, and Laravel, creating fast, reliable, and user-friendly digital experiences. Blends strong technical depth with a practical approach to building APIs, dashboards, and full web platforms.',
}

// accent = #E05A47  muted = #9CA3AF  dim = #4B5563
export const experiences = [
  {
    id: 1,
    company: 'First Fintech Corporation',
    role: 'Frontend Developer',
    period: 'Jul 2025 – Present',
    color: '#E05A47',
    highlights: [
      'Developed Arabic RTL layout, dark theme, breadcrumbs, and config-based translation; form validation on Blade files with AJAX.',
      'Built server-side data handling with search, pagination, and filtering using Grid.js.',
      'Used TanStack React Query for API data fetching, caching, and query invalidation.',
      'Built forms with React Hook Form + Zod for complex controlled validation.',
      'Rendered and managed tabular data using TanStack Table with server-side pagination.',
      'Implemented TOTP (Google Authenticator) and OTP with backend authorization for login.',
      'Used code splitting and lazy loading for chunk-based optimization.',
      'Applied debounce, throttle, indexing, and lazy loading relation optimizations.',
    ],
  },
  {
    id: 2,
    company: 'Trioplus Technology Pvt. Ltd',
    role: 'Full Stack Developer',
    period: 'Feb 2024 – May 2025',
    color: '#9CA3AF',
    highlights: [
      'Maintained and updated existing codebases.',
      'Created MVPs aligned with Figma prototypes and client specs.',
      'Integrated third-party payment systems: eSewa and Khalti.',
      'Implemented Gmail-based SMTP email delivery for forms.',
      'Built a Cart System with persistent storage via State management.',
      'Assisted in creating Docker images and YAML files for Jenkins CI/CD coordinated with DevOps.',
    ],
  },
  {
    id: 3,
    company: 'Trioplus Technology Pvt. Ltd',
    role: 'Intern',
    period: 'Apr 2023 – Jul 2023',
    color: '#4B5563',
    highlights: [
      'Applied media queries, Bootstrap, and Tailwind for site responsiveness.',
      'Developed front-end API calls with AJAX/jQuery validated via Postman.',
      'Created APIs following the MVC pattern.',
    ],
  },
]

export const skills = {
  Frontend: ['React', 'TypeScript', 'TanStack Query', 'TanStack Table', 'React Hook Form', 'Zod', 'Redux', 'Tailwind CSS', 'Grid.js', 'React Router'],
  Backend: ['Laravel', 'Node.js', 'Express.js', 'REST API', 'JWT', 'Bcrypt', 'SMTP'],
  Database: ['MySQL', 'RDBMS'],
  DevOps: ['Docker', 'Jenkins CI/CD', 'GitHub', 'Bitbucket'],
  Tools: ['Postman', 'Swagger', 'Figma', 'Browser DevTools'],
  Patterns: ['MVC', 'CSR', 'SSR', 'CRUD', 'Auth Middleware', 'Throttling'],
}

export const projects = [
  {
    id: 1,
    title: 'Fintech Dashboard',
    desc: 'Arabic RTL-ready fintech platform with dark mode, TanStack Table for server-side pagination, React Query for caching, and TOTP/OTP authentication.',
    tags: ['React', 'TanStack', 'Laravel', 'RTL'],
    color: '#E05A47',
    year: '2025',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    desc: 'Full-stack MVP aligned with Figma designs, eSewa & Khalti payment integration, persistent cart with state management, and Docker-based CI/CD pipeline.',
    tags: ['React', 'Laravel', 'Docker', 'eSewa'],
    color: '#9CA3AF',
    year: '2024',
  },
  {
    id: 3,
    title: 'Form Validation Engine',
    desc: 'React Hook Form + Zod-powered complex form system with controlled inputs, multi-step validation, and server-side error binding.',
    tags: ['React', 'Zod', 'TypeScript'],
    color: '#E05A47',
    year: '2024',
  },
  {
    id: 4,
    title: 'API Gateway (MVC)',
    desc: 'RESTful API built on Laravel following MVC architecture with JWT auth, middleware throttling, AJAX/jQuery front-end client, and Postman docs.',
    tags: ['Laravel', 'JWT', 'REST API', 'jQuery'],
    color: '#9CA3AF',
    year: '2023',
  },
]

export const education = {
  school: 'Softwarica (Coventry University), Maitidevi',
  degree: 'Bachelor in Hons Computing',
  period: 'Sep 2020 – Nov 2023',
}
