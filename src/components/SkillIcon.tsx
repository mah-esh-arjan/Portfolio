import {
  siApachekafka, siBitbucket, siBootstrap, siDocker, siExpress, siGit, siGithub, siJavascript, siJenkins,
  siJquery, siJsonwebtokens, siK3s, siLaravel, siMysql, siNginx, siNodedotjs, siOpenjdk, siPhp, siPostman,
  siReact, siReacthookform, siReactquery, siReactrouter, siReacttable, siRedux, siSpringboot, siSwagger,
  siTailwindcss, siTypescript, siZod,
} from 'simple-icons'

const logos: Record<string, { path: string; hex: string }> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  PHP: siPhp,
  Java: siOpenjdk,
  React: siReact,
  'React Router': siReactrouter,
  Redux: siRedux,
  'TanStack Query': siReactquery,
  'TanStack Table': siReacttable,
  'React Hook Form': siReacthookform,
  Zod: siZod,
  'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap,
  jQuery: siJquery,
  Laravel: siLaravel,
  'Spring Boot': siSpringboot,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  JWT: siJsonwebtokens,
  MySQL: siMysql,
  Docker: siDocker,
  'Docker Compose': siDocker,
  Nginx: siNginx,
  'Jenkins CI/CD': siJenkins,
  Git: siGit,
  GitHub: siGithub,
  Bitbucket: siBitbucket,
  Postman: siPostman,
  Swagger: siSwagger,
  'k3s and Ingress': siK3s,
  'Apache Kafka': siApachekafka,
}

// Line icons for skills that are concepts, not products
const concepts: Record<string, string> = {
  SQL: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  'REST APIs': 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  CDN: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  Microservices: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  OpenFeign: 'M7 17L17 7M9 7h8v8',
  'Asynchronous communication': 'M4 8h15l-4-4M20 16H5l4 4',
}

// Brand colors too close to the card background (e.g. black on dark) fall back to the text color
function brandColor(hex: string, background: number) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const contrast = (Math.max(luminance, background) + 0.05) / (Math.min(luminance, background) + 0.05)
  return contrast >= 2 ? `#${hex}` : 'var(--text-primary)'
}

// Relative luminance of --bg-surface in each theme
const DARK_SURFACE = 0.0086
const LIGHT_SURFACE = 1

export default function SkillIcon({ name, className = 'w-7 h-7' }: { name: string; className?: string }) {
  const logo = logos[name]

  return (
    <svg
      viewBox="0 0 24 24"
      className={`skill-icon shrink-0 ${className}`}
      style={
        logo &&
        ({
          '--brand-dark': brandColor(logo.hex, DARK_SURFACE),
          '--brand-light': brandColor(logo.hex, LIGHT_SURFACE),
        } as React.CSSProperties)
      }
      aria-hidden="true"
      {...(logo
        ? { fill: 'currentColor' }
        : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' })}
    >
      <path d={logo ? logo.path : concepts[name]} />
    </svg>
  )
}
