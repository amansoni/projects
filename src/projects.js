// Portfolio registry. Order defines Previous/Next navigation.
// Add a real project by setting `href` and removing `placeholder`.
const BASE = import.meta.env.BASE_URL

export const projects = [
  {
    slug: 'aaos',
    href: `${BASE}aaos/`,
    title: 'African Agricultural Operating System',
    short: 'AAOS',
    summary: 'A multilingual, voice-first platform connecting African farmers with buyers, logistics, finance and AI advice.',
    categories: ['Marketplace', 'AI', 'Agriculture'],
    status: 'Concept / MVP Planning',
    year: '2026',
  },
  { slug: 'project-2', title: 'Future Project', summary: 'Details coming soon.', categories: ['TBD'], status: 'Planned', year: 'TBD', placeholder: true },
  { slug: 'project-3', title: 'Future Project', summary: 'Details coming soon.', categories: ['TBD'], status: 'Planned', year: 'TBD', placeholder: true },
  { slug: 'project-4', title: 'Future Project', summary: 'Details coming soon.', categories: ['TBD'], status: 'Planned', year: 'TBD', placeholder: true },
]

export const HOME = BASE
export const GITHUB = 'https://github.com/amansoni/projects'
export const LINKEDIN = 'https://www.linkedin.com/in/amansoni'

export function neighbours(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  return { prev: projects[i - 1] ?? null, next: projects[i + 1] ?? null }
}
