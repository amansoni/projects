import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpDown, ArrowLeftRight, Sprout, Users, Calendar, User, Activity } from 'lucide-react'
import { Reveal, Counter, Section, IconBox } from '../ui.jsx'
import { SiteHeader, Breadcrumb, SiteFooterBar, GithubIcon } from '../chrome.jsx'
import { HOME, neighbours } from '../projects.js'
import * as d from './data.js'

const SECTIONS = [['overview', 'Overview'], ['problem', 'Problem'], ['opportunity', 'Opportunity'], ['solution', 'Solution'], ['market', 'Market'], ['features', 'Features'], ['roadmap', 'Roadmap'], ['impact', 'Impact'], ['lessons', 'Lessons'], ['tech', 'Tech']]

function Header() {
  const { meta } = d
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:pt-32">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand/20 via-accent/10 to-gold/10 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl">
        <Breadcrumb items={[{ label: 'Projects', href: HOME }, { label: 'AAOS' }]} />
        <a href={HOME} className="btn-ghost mt-6 !px-4 !py-2"><ArrowLeft size={16} /> Back to Projects</a>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-10 max-w-4xl">
          <div className="flex flex-wrap gap-2">
            {meta.categories.map((c) => (
              <span key={c} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">{c}</span>
            ))}
          </div>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
            African Agricultural <span className="gradient-text">Operating System</span> (AAOS)
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-zinc-400 sm:text-xl">{meta.summary}</p>
        </motion.div>
        <dl className="mt-10 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
          {[[Activity, 'Status', meta.status], [User, 'Role', meta.role], [Calendar, 'Timeline', meta.timeline]].map(([Icon, k, v]) => (
            <div key={k} className="flex items-start gap-3">
              <Icon size={18} className="mt-0.5 text-brand" />
              <div><dt className="text-xs uppercase tracking-widest text-zinc-500">{k}</dt><dd className="mt-1 text-sm font-medium text-white">{v}</dd></div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function SectionNav() {
  return (
    <div className="sticky top-16 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
      <nav aria-label="Case study sections" className="hide-scrollbar mx-auto flex max-w-6xl gap-6 overflow-x-auto px-5 py-3 text-sm text-zinc-400 sm:px-8">
        {SECTIONS.map(([id, l]) => (
          <a key={id} href={`#${id}`} className="shrink-0 transition hover:text-white">{l}</a>
        ))}
      </nav>
    </div>
  )
}

function Overview() {
  return (
    <Section id="overview" eyebrow="Project overview" title="At a glance">
      <Reveal className="glass grid gap-px overflow-hidden !p-0 sm:grid-cols-2">
        {d.overview.map((o) => (
          <div key={o.label} className="bg-ink/60 p-6 sm:p-8">
            <div className="text-xs font-semibold uppercase tracking-widest text-brand">{o.label}</div>
            <p className="mt-3 text-zinc-300">{o.text}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}

function Problem() {
  return (
    <Section id="problem" eyebrow="01 · Problem" title="The World's Most Important Farmers Are Still Excluded">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.problems.map((p, i) => (
          <Reveal key={p.title} delay={0.06 * i} className="glass glass-hover h-full p-6">
            <div className="flex items-center justify-between">
              <IconBox icon={p.icon} color={p.color} />
              <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: `${p.color}1f`, color: p.color }}>{p.stat}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Opportunity() {
  return (
    <Section id="opportunity" eyebrow="02 · Opportunity" title="Why this is worth building now">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.opportunities.map((o, i) => (
          <Reveal key={o.title} delay={0.06 * i} className={`glass glass-hover h-full p-6 ${i === 0 ? 'lg:col-span-1 border-brand/30 bg-brand/10' : ''}`}>
            <div className="flex items-center gap-3">
              <IconBox icon={o.icon} color={o.color} />
              <span className="text-2xl font-extrabold text-white">{o.big}</span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{o.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{o.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Solution() {
  const [active, setActive] = useState(d.modules[0].id)
  const m = d.modules.find((x) => x.id === active)
  return (
    <Section id="solution" eyebrow="03 · Solution" title="One platform for both sides of the market" intro="Select a module to see its purpose, value and expected impact.">
      <Reveal className="glass p-5 sm:p-8">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1.5fr_auto_1fr]">
          <div className="rounded-xl border border-white/10 bg-black/30 p-5 text-center">
            <div className="mx-auto w-fit"><IconBox icon={Sprout} /></div>
            <div className="mt-3 font-semibold text-white">Farmers</div>
          </div>
          <ArrowUpDown className="mx-auto text-brand md:hidden" aria-hidden="true" />
          <ArrowLeftRight className="hidden text-brand md:block" aria-hidden="true" />
          <div className="rounded-2xl border border-brand/40 bg-gradient-to-b from-brand/20 to-transparent p-5 text-center shadow-[0_0_60px_-20px_#00A86B]">
            <div className="font-bold text-white">AAOS Platform</div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {d.modules.map((x) => (
                <button key={x.id} onClick={() => setActive(x.id)} aria-pressed={active === x.id}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-xs font-medium transition ${active === x.id ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-white'}`}>
                  <x.icon size={18} style={{ color: x.color }} />{x.name}
                </button>
              ))}
            </div>
          </div>
          <ArrowUpDown className="mx-auto text-brand md:hidden" aria-hidden="true" />
          <ArrowLeftRight className="hidden text-brand md:block" aria-hidden="true" />
          <div className="rounded-xl border border-white/10 bg-black/30 p-5 text-center">
            <div className="mx-auto w-fit"><IconBox icon={Users} color="#2563EB" /></div>
            <div className="mt-3 font-semibold text-white">Buyers</div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
            className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-black/30 p-6 md:grid-cols-3">
            {[['Purpose', m.purpose], ['Value proposition', m.value], ['Expected impact', m.impact]].map(([k, v]) => (
              <div key={k}>
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: m.color }}>{k}</div>
                <p className="mt-2 text-sm text-zinc-300">{v}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </Section>
  )
}

function Market() {
  const [year, setYear] = useState(2030)
  const cur = d.growth.find((g) => g.year === year)
  const rows = [
    { tag: 'TAM', big: '$1 Trillion', sub: 'African food & agribusiness economy', w: '100%', c: '#2563EB' },
    { tag: 'SAM', big: '50M', sub: `Agricultural workers · ${d.sam.join(', ')}`, w: '84%', c: '#F4B400' },
    { tag: 'SOM', big: '5M farmers', sub: '50K buyers', w: '68%', c: '#00A86B' },
  ]
  return (
    <Section id="market" eyebrow="04 · Market" title="Massive market, clear entry point">
      <div className="grid gap-4">
        {rows.map((r, i) => (
          <motion.div key={r.tag} initial={{ opacity: 0, scaleX: 0.7 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.15 }}
            className="flex origin-left flex-col justify-between gap-1 rounded-2xl border p-5 sm:flex-row sm:items-center"
            style={{ width: r.w, minWidth: 'min(100%, 320px)', borderColor: `${r.c}66`, background: `linear-gradient(90deg, ${r.c}26, transparent)` }}>
            <div className="text-xl font-extrabold tracking-wider" style={{ color: r.c }}>{r.tag}</div>
            <div className="text-xl font-bold text-white sm:text-2xl">{r.big}</div>
            <div className="text-sm text-zinc-400">{r.sub}</div>
          </motion.div>
        ))}
      </div>
      <Reveal className="glass mt-10 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Illustrative growth to SOM</h3>
            <p className="text-sm text-zinc-500">Planning scenario, not a forecast.</p>
          </div>
          <div className="flex gap-1 rounded-full border border-white/10 p-1" role="group" aria-label="Select year">
            {d.growth.map((g) => (
              <button key={g.year} onClick={() => setYear(g.year)} aria-pressed={year === g.year}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${year === g.year ? 'bg-brand text-ink' : 'text-zinc-400 hover:text-white'}`}>{g.year}</button>
            ))}
          </div>
        </div>
        <div className="mt-8 flex h-48 items-end gap-3 sm:gap-6">
          {d.growth.map((g) => (
            <div key={g.year} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="text-xs text-zinc-400">{g.farmers}M</div>
              <motion.div className="w-full rounded-t-lg" style={{ background: g.year === year ? 'linear-gradient(180deg,#00A86B,#2563EB)' : 'rgba(255,255,255,0.1)' }}
                initial={{ height: 0 }} whileInView={{ height: `${Math.max((g.farmers / 5) * 100, 3) * 0.8}%` }} viewport={{ once: true }} transition={{ duration: 1 }} />
              <div className={`text-xs ${g.year === year ? 'font-bold text-white' : 'text-zinc-500'}`}>{g.year}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-center">
          <div><div className="text-3xl font-bold text-brand">{cur.farmers}M</div><div className="text-sm text-zinc-400">Farmers in {year}</div></div>
          <div><div className="text-3xl font-bold text-gold">{cur.buyers}K</div><div className="text-sm text-zinc-400">Buyers in {year}</div></div>
        </div>
      </Reveal>
    </Section>
  )
}

function Features() {
  return (
    <Section id="features" eyebrow="05 · Product features" title="What the product does">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.features.map((f, i) => (
          <Reveal key={f.title} delay={0.05 * (i % 4)} className="glass glass-hover h-full p-6">
            <IconBox icon={f.icon} color={f.color} />
            <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {[['Problem solved', f.problem], ['Key capability', f.capability], ['Expected outcome', f.outcome]].map(([k, v]) => (
                <div key={k}><dt className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: f.color }}>{k}</dt><dd className="mt-0.5 text-zinc-400">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-32 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">06 · Roadmap</p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">Seven phases to a pan-African platform</h2>
          <p className="mt-4 text-zinc-400">Scroll horizontally to follow the journey.</p>
        </Reveal>
      </div>
      <div className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]" tabIndex={0} aria-label="Roadmap phases">
        {d.roadmap.map((p, i) => (
          <motion.article key={p.phase} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.5, delay: 0.04 * i }}
            className="glass w-[290px] shrink-0 snap-start p-6 sm:w-[330px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-sm font-bold text-white">{p.phase}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-brand/60 to-transparent" />
            </div>
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            {[['Goals', p.goals], ['Deliverables', p.deliverables]].map(([k, v]) => (
              <div key={k} className="mt-4"><div className="text-[11px] font-semibold uppercase tracking-widest text-gold">{k}</div><p className="mt-1 text-sm text-zinc-400">{v}</p></div>
            ))}
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Impact() {
  return (
    <Section id="impact" eyebrow="07 · Impact" title="Expected social and economic impact" intro="Target outcomes at full scale (2030 planning scenario).">
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {d.impactMetrics.map((m, i) => (
          <Reveal key={m.label} delay={0.08 * i} className="glass p-6 text-center">
            <div className="gradient-text text-4xl font-extrabold sm:text-5xl"><Counter {...m} /></div>
            <div className="mt-2 text-sm text-zinc-400">{m.label}</div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.impactCards.map((c, i) => (
          <Reveal key={c.title} delay={0.05 * i} className="glass glass-hover flex gap-4 p-5">
            <IconBox icon={c.icon} color={['#00A86B', '#F4B400', '#2563EB'][i % 3]} />
            <div><h3 className="font-semibold text-white">{c.title}</h3><p className="mt-1 text-sm text-zinc-400">{c.text}</p></div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Lessons() {
  return (
    <Section id="lessons" eyebrow="08 · Lessons learned" title="What I learned developing the concept">
      <div className="grid gap-4 md:grid-cols-2">
        {d.lessons.map((l, i) => (
          <Reveal key={l.title} delay={0.05 * (i % 2)} className="glass flex gap-4 p-6">
            <IconBox icon={l.icon} color={['#00A86B', '#F4B400', '#2563EB'][i % 3]} />
            <div><h3 className="font-semibold text-white">{l.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{l.text}</p></div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Tech() {
  return (
    <Section id="tech" eyebrow="09 · Technology" title="Technology stack">
      <Reveal className="flex flex-wrap gap-3">
        {d.techBadges.map((b) => (
          <span key={b} className="glass px-4 py-2 text-sm font-medium text-white transition hover:border-brand/60 hover:text-brand">{b}</span>
        ))}
      </Reveal>
    </Section>
  )
}

function ProjectNav() {
  const { prev, next } = neighbours('aaos')
  const Slot = ({ p, dir }) => {
    const label = dir === 'prev' ? 'Previous project' : 'Next project'
    const inner = (
      <>
        <div className="text-xs uppercase tracking-widest text-zinc-500">{label}</div>
        <div className="mt-1 font-semibold text-white">{p ? p.title : 'None yet'}</div>
        <div className="text-xs text-zinc-500">{p ? (p.placeholder ? 'Coming soon' : p.status) : 'You are at the start of the portfolio'}</div>
      </>
    )
    const align = dir === 'prev' ? 'text-left' : 'text-right'
    if (p && !p.placeholder) return <a href={p.href} className={`glass glass-hover p-5 ${align}`}>{inner}</a>
    return <div aria-disabled="true" className={`glass border-dashed p-5 opacity-50 ${align}`}>{inner}</div>
  }
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-transparent to-brand/5">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2"><Slot p={prev} dir="prev" /><Slot p={next} dir="next" /></div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a href={HOME} className="btn-ghost"><ArrowLeft size={16} /> Back to Projects</a>
          <a href={d.meta.github} target="_blank" rel="noreferrer" className="btn-primary"><GithubIcon /> GitHub Repository <ArrowRight size={16} /></a>
        </div>
      </div>
      <SiteFooterBar />
    </footer>
  )
}

export default function CaseStudy() {
  return (
    <>
      <SiteHeader />
      <Header />
      <SectionNav />
      <main>
        <Overview />
        <Problem />
        <Opportunity />
        <Solution />
        <Market />
        <Features />
        <Roadmap />
        <Impact />
        <Lessons />
        <Tech />
      </main>
      <ProjectNav />
    </>
  )
}
