import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, ArrowDown, ArrowUpDown, ArrowLeftRight, Home, Quote, Sprout, Users, Check } from 'lucide-react'
import HeroMap from './HeroMap.jsx'
import { Reveal, Counter, Section, IconBox } from './ui.jsx'
import * as d from './data.js'

const GITHUB = 'https://github.com/amansoni/projects'
const LINKEDIN = 'https://www.linkedin.com/in/amansoni'

const GithubIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
)
const LinkedinIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
)

function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const links = [['problem', 'Problem'], ['opportunity', 'Opportunity'], ['solution', 'Solution'], ['market', 'Market'], ['roadmap', 'Roadmap'], ['impact', 'Impact']]
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 font-bold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-ink"><Sprout size={16} /></span>
          AAOS
        </a>
        <nav className="hidden gap-7 text-sm text-zinc-400 md:flex">
          {links.map(([id, l]) => (
            <a key={id} href={`#${id}`} className="transition hover:text-white">{l}</a>
          ))}
        </nav>
        <a href={GITHUB} className="btn-ghost !px-4 !py-2" target="_blank" rel="noreferrer">
          <GithubIcon /> <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
      <motion.div style={{ scaleX }} className="h-px origin-left bg-gradient-to-r from-brand to-gold" />
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand/30 via-accent/20 to-gold/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute right-[-10%] top-24 h-[640px] w-[640px] opacity-30 md:right-[2%] md:opacity-90">
          <HeroMap />
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <span className="glass inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" /> Concept / MVP Planning
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Building Africa&rsquo;s <span className="gradient-text">Agricultural Operating System</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            A multilingual, voice-first platform connecting millions of African farmers directly to buyers, logistics providers, financial services, and agricultural intelligence.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#thesis" className="btn-primary">Read Executive Summary <ArrowRight size={16} /></a>
            <a href="#roadmap" className="btn-ghost">View Roadmap</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon /> GitHub Repository</a>
          </div>
        </motion.div>
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
          {d.heroStats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 * i} className="glass p-6">
              <div className="text-3xl font-bold text-white sm:text-4xl"><Counter {...s} /></div>
              <div className="mt-1 text-sm text-zinc-400">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <Section id="problem" eyebrow="01 · The Problem" title="The World's Most Important Farmers Are Still Excluded">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.problemStats.map((s, i) => (
          <Reveal key={s.text} delay={0.08 * i} className="glass glass-hover h-full p-6">
            <IconBox icon={s.icon} color={s.color} />
            <div className="mt-5 text-3xl font-bold text-white">
              {s.display ?? <Counter to={s.to} suffix={s.suffix} />}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="glass mt-10 p-6 sm:p-10">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-zinc-500">The broken supply chain</p>
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          {d.brokenChain.map((n, i) => (
            <div key={n.title} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="w-full flex-1 rounded-xl border border-white/10 bg-black/30 p-5 text-center"
                style={{ boxShadow: `0 0 40px -18px ${n.color}` }}
              >
                <div className="mx-auto w-fit"><IconBox icon={n.icon} color={n.color} /></div>
                <div className="mt-3 font-semibold text-white">{n.title}</div>
                <div className="mt-1 text-xs text-zinc-400">{n.metric}</div>
              </motion.div>
              {i < d.brokenChain.length - 1 && (
                <>
                  <ArrowDown className="text-zinc-600 lg:hidden" />
                  <ArrowRight className="hidden shrink-0 text-zinc-600 lg:block" />
                </>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-zinc-500">Metrics are indicative industry estimates for illustration.</p>
      </Reveal>
    </Section>
  )
}

function WhyNow() {
  return (
    <Section id="opportunity" eyebrow="02 · Why Now" title="A Once-in-a-Generation Opportunity">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {d.whyNow.map((c, i) => (
          <Reveal key={c.title} delay={0.07 * i} className={`glass glass-hover p-6 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
            <IconBox icon={c.icon} color={['#00A86B', '#F4B400', '#2563EB', '#a855f7', '#14b8a6'][i]} />
            <h3 className="mt-4 text-lg font-semibold text-white">{c.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{c.text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-0 right-0 top-[19px] h-px bg-white/10" />
          <motion.div
            className="absolute left-0 top-[19px] h-px origin-left bg-gradient-to-r from-brand to-gold"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8 }}
            style={{ width: '100%' }}
          />
          <div className="relative grid grid-cols-5 gap-2">
            {d.timeline.map((t, i) => (
              <motion.div key={t.year} className="text-center" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.25 }}>
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-brand bg-ink text-[11px] font-bold text-white">{t.year.slice(2)}</div>
                <div className="text-sm font-semibold text-white">{t.year}</div>
                <div className="mt-1 hidden text-xs text-zinc-500 sm:block">{t.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal className="mt-14 overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 via-transparent to-brand/10 p-8 text-center sm:p-12">
        <div className="text-5xl font-extrabold text-white sm:text-7xl"><Counter to={1} prefix="$" suffix=" Trillion" /></div>
        <p className="mt-3 text-lg text-gold">African Agribusiness Opportunity</p>
      </Reveal>
    </Section>
  )
}

function Solution() {
  const [active, setActive] = useState(d.modules[0].id)
  const m = d.modules.find((x) => x.id === active)
  return (
    <Section id="solution" eyebrow="03 · The Solution" title="The Agricultural Operating System for Africa" intro="One platform connecting both sides of the market. Select a module to explore it.">
      <Reveal className="glass p-6 sm:p-10">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1.4fr_auto_1fr]">
          <div className="rounded-xl border border-white/10 bg-black/30 p-6 text-center">
            <div className="mx-auto w-fit"><IconBox icon={Sprout} /></div>
            <div className="mt-3 font-semibold text-white">Farmers</div>
          </div>
          <ArrowUpDown className="mx-auto text-brand md:hidden" />
          <ArrowLeftRight className="hidden text-brand md:block" />
          <div className="rounded-2xl border border-brand/40 bg-gradient-to-b from-brand/20 to-transparent p-6 text-center shadow-[0_0_60px_-20px_#00A86B]">
            <div className="text-lg font-bold text-white">AAOS Platform</div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {d.modules.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setActive(x.id)}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-xs font-medium transition ${active === x.id ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-white'}`}
                  aria-pressed={active === x.id}
                >
                  <x.icon size={18} style={{ color: x.color }} />
                  {x.name}
                </button>
              ))}
            </div>
          </div>
          <ArrowUpDown className="mx-auto text-brand md:hidden" />
          <ArrowLeftRight className="hidden text-brand md:block" />
          <div className="rounded-xl border border-white/10 bg-black/30 p-6 text-center">
            <div className="mx-auto w-fit"><IconBox icon={Users} color="#2563EB" /></div>
            <div className="mt-3 font-semibold text-white">Buyers</div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
            className="mt-8 grid gap-4 rounded-xl border border-white/10 bg-black/30 p-6 md:grid-cols-3"
          >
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
  return (
    <Section id="market" eyebrow="04 · Market Opportunity" title="Massive Market, Clear Entry Point">
      <div className="mx-auto grid max-w-5xl place-items-center gap-4">
        {[
          { tag: 'TAM', big: '$1 Trillion', sub: 'African Food & Agribusiness Economy', w: '100%', c: '#2563EB' },
          { tag: 'SAM', big: '50M', sub: 'Agricultural Workers · ' + d.sam.join(' · '), w: '82%', c: '#F4B400' },
          { tag: 'SOM', big: '5M Farmers', sub: '50K Buyers', w: '64%', c: '#00A86B' },
        ].map((r, i) => (
          <motion.div
            key={r.tag}
            initial={{ opacity: 0, scaleX: 0.6 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.2 }}
            className="flex flex-col items-center justify-between gap-2 rounded-2xl border p-6 text-center sm:flex-row sm:text-left"
            style={{ width: r.w, minWidth: 'min(100%, 300px)', borderColor: `${r.c}66`, background: `linear-gradient(90deg, ${r.c}26, transparent)` }}
          >
            <div className="text-2xl font-extrabold tracking-wider" style={{ color: r.c }}>{r.tag}</div>
            <div className="text-2xl font-bold text-white sm:text-3xl">{r.big}</div>
            <div className="text-sm text-zinc-400">{r.sub}</div>
          </motion.div>
        ))}
      </div>

      <Reveal className="glass mx-auto mt-14 max-w-5xl p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Illustrative growth to SOM</h3>
            <p className="text-sm text-zinc-500">Planning scenario, not a forecast. Pick a year.</p>
          </div>
          <div className="flex gap-1 rounded-full border border-white/10 p-1">
            {d.growth.map((g) => (
              <button key={g.year} onClick={() => setYear(g.year)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${year === g.year ? 'bg-brand text-ink' : 'text-zinc-400 hover:text-white'}`}>
                {g.year}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 flex h-56 items-end gap-3 sm:gap-6">
          {d.growth.map((g) => {
            const on = g.year === year
            return (
              <div key={g.year} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="text-xs text-zinc-400">{g.farmers}M</div>
                <motion.div
                  className="w-full rounded-t-lg"
                  style={{ background: on ? 'linear-gradient(180deg,#00A86B,#2563EB)' : 'rgba(255,255,255,0.1)' }}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${Math.max((g.farmers / 5) * 100, 3) * 0.82}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
                <div className={`text-xs ${on ? 'font-bold text-white' : 'text-zinc-500'}`}>{g.year}</div>
              </div>
            )
          })}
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
    <Section id="features" eyebrow="05 · Product" title="Everything a Farmer Needs, in One Place">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.features.map((f, i) => (
          <Reveal key={f.title} delay={0.05 * (i % 4)} className="glass glass-hover group h-full p-6">
            <IconBox icon={f.icon} color={f.color} />
            <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {[['Problem solved', f.problem], ['Key capability', f.capability], ['Expected outcome', f.outcome]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: f.color }}>{k}</dt>
                  <dd className="mt-0.5 text-zinc-400">{v}</dd>
                </div>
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
    <section id="roadmap" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand">06 · Roadmap</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">Seven Phases to a Pan-African Platform</h2>
          <p className="mt-5 text-zinc-400">Scroll horizontally to follow the journey.</p>
        </Reveal>
      </div>
      <div className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {d.roadmap.map((p, i) => (
          <motion.article
            key={p.phase}
            initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.6, delay: 0.05 * i }}
            className="glass relative w-[300px] shrink-0 snap-start p-6 sm:w-[340px]"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-sm font-bold text-white">{p.phase}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-brand/60 to-transparent" />
            </div>
            <h3 className="text-xl font-semibold text-white">{p.title}</h3>
            {[['Goals', p.goals], ['Deliverables', p.deliverables]].map(([k, v]) => (
              <div key={k} className="mt-4">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-gold">{k}</div>
                <p className="mt-1 text-sm text-zinc-400">{v}</p>
              </div>
            ))}
            <div className="mt-5 rounded-lg bg-brand/10 px-3 py-2 text-xs font-medium text-brand">Expected users: {p.users}</div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Impact() {
  return (
    <Section id="impact" eyebrow="07 · Impact" title="Measured in Lives Improved">
      <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
        {d.impactMetrics.map((m, i) => (
          <Reveal key={m.label} delay={0.08 * i}>
            <div className="gradient-text text-5xl font-extrabold sm:text-6xl lg:text-7xl"><Counter {...m} /></div>
            <div className="mt-2 text-sm text-zinc-400 sm:text-base">{m.label}</div>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.impactCards.map((c, i) => (
          <Reveal key={c.title} delay={0.06 * i} className="glass glass-hover flex gap-4 p-6">
            <IconBox icon={c.icon} color={['#00A86B', '#F4B400', '#2563EB'][i % 3]} />
            <div>
              <h3 className="font-semibold text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Tech() {
  return (
    <Section id="tech" eyebrow="08 · Technology" title="Technology Stack">
      <Reveal className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
        {d.techBadges.map((b) => (
          <span key={b} className="glass px-4 py-2 text-sm font-medium text-white transition hover:border-brand/60 hover:text-brand">{b}</span>
        ))}
      </Reveal>
      <div className="mx-auto mt-14 max-w-4xl space-y-3">
        {d.archLayers.map((l, i) => (
          <Reveal key={l.name} delay={0.06 * i}>
            <div className="glass flex items-center gap-4 p-4 sm:p-5" style={{ marginInline: `${i % 2 ? 0 : 0}px`, borderLeft: `3px solid ${l.color}` }}>
              <IconBox icon={l.icon} color={l.color} />
              <div className="flex-1">
                <div className="font-semibold text-white">{l.name}</div>
                <div className="text-sm text-zinc-400">{l.text}</div>
              </div>
              <span className="hidden text-xs text-zinc-600 sm:block">Layer {i + 1}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Thesis() {
  return (
    <Section id="thesis" eyebrow="09 · Investment Thesis" title="Why This Matters" intro="AAOS sits at the intersection of five compounding markets.">
      <Reveal className="relative mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
        {d.thesis.map((t) => (
          <div key={t.name} className="glass flex items-center gap-3 px-5 py-4">
            <t.icon size={20} className="text-brand" />
            <span className="font-medium text-white">{t.name}</span>
          </div>
        ))}
      </Reveal>
      <Reveal className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand/15 via-white/[0.02] to-gold/10 p-8 sm:p-14">
        <Quote className="absolute right-6 top-6 text-white/10" size={80} />
        <blockquote className="relative text-2xl font-semibold leading-snug text-white sm:text-4xl">
          &ldquo;West Africa supplies. South Africa buys. <span className="gradient-text">AAOS connects them.</span>&rdquo;
        </blockquote>
      </Reveal>
      <Reveal className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
        {['Underserved, high-growth market', 'Compounding network effects', 'Multiple revenue layers: marketplace, logistics, finance'].map((t) => (
          <div key={t} className="flex gap-3 text-sm text-zinc-400"><Check size={18} className="mt-0.5 shrink-0 text-brand" />{t}</div>
        ))}
      </Reveal>
    </Section>
  )
}

function Footer() {
  const link = 'inline-flex items-center gap-2 text-zinc-400 transition hover:text-white'
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-transparent to-brand/5">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-ink"><Sprout size={16} /></span> AAOS
          </div>
          <p className="mt-4 max-w-xs text-sm text-zinc-400">Building the digital infrastructure layer for African agriculture.</p>
        </div>
        <div className="space-y-4 text-sm">
          <div><div className="text-xs uppercase tracking-widest text-zinc-500">Project Status</div><div className="mt-1 text-white">Concept / MVP Planning</div></div>
          <div><div className="text-xs uppercase tracking-widest text-zinc-500">Author</div><div className="mt-1 text-white">Aman Soni</div></div>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <div className="text-xs uppercase tracking-widest text-zinc-500">Links</div>
          <a className={link} href={GITHUB} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          <a className={link} href={LINKEDIN} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
          <a className={link} href="https://amansoni.github.io/projects/"><Home size={18} /> Projects Home</a>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-zinc-600">© {new Date().getFullYear()} Aman Soni. Figures are illustrative planning estimates.</div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <WhyNow />
        <Solution />
        <Market />
        <Features />
        <Roadmap />
        <Impact />
        <Tech />
        <Thesis />
      </main>
      <Footer />
    </>
  )
}
