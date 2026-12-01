import { ChevronRight } from 'lucide-react'
import { GITHUB, LINKEDIN, HOME } from './projects.js'

export const GithubIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
)

export const LinkedinIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
)

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href={HOME} className="flex items-center gap-2 font-semibold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-sm font-bold text-ink">A</span>
          Aman Soni
        </a>
        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <a href={HOME} className="transition hover:text-white">Projects</a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a>
        </nav>
      </div>
    </header>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
      {items.map((it, i) => (
        <span key={it.label} className="inline-flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={14} className="text-zinc-700" />}
          {it.href ? <a href={it.href} className="transition hover:text-white">{it.label}</a> : <span aria-current="page" className="text-zinc-300">{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function SiteFooterBar() {
  return (
    <div className="border-t border-white/5 py-6 text-center text-xs text-zinc-600">
      <div className="flex items-center justify-center gap-5">
        <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white"><GithubIcon width={14} height={14} /> GitHub</a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white"><LinkedinIcon width={14} height={14} /> LinkedIn</a>
      </div>
      <p className="mt-3">&copy; {new Date().getFullYear()} Aman Soni</p>
    </div>
  )
}
