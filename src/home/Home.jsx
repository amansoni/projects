import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../ui.jsx'
import { SiteHeader, SiteFooterBar } from '../chrome.jsx'
import { projects } from '../projects.js'

function Card({ p, i }) {
  const body = (
    <>
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>{String(i + 1).padStart(2, '0')}</span>
        <span>{p.year}</span>
      </div>
      <div className="mt-8 flex flex-wrap gap-1.5">
        {p.categories.map((c) => (
          <span key={c} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-400">{c}</span>
        ))}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{p.title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{p.summary}</p>
      <div className="mt-6 flex items-center justify-between text-sm">
        <span className={p.placeholder ? 'text-zinc-600' : 'text-brand'}>{p.status}</span>
        {!p.placeholder && <ArrowUpRight size={18} className="text-zinc-500 transition group-hover:text-white" />}
      </div>
    </>
  )
  const cls = 'glass group block h-full p-6'
  return p.placeholder ? (
    <div className={`${cls} border-dashed opacity-60`}>{body}</div>
  ) : (
    <a href={p.href} className={`${cls} glass-hover`}>{body}</a>
  )
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-36 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Portfolio</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">Projects</h1>
          <p className="mt-5 text-lg text-zinc-400">Product concepts and software projects, written up as case studies.</p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={0.06 * i}><Card p={p} i={i} /></Reveal>
          ))}
        </div>
      </main>
      <SiteFooterBar />
    </>
  )
}
