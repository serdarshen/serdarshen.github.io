import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Copy01Icon, GithubIcon, Linkedin01Icon, Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type ReactNode } from 'react'

import { GlassActionButton, GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { turnTheme, useTheme, warmTheme } from './theme'

// ——— Your content. Edit here. ———

const NAME = 'Serdar Şen'
const EMAIL = 'hello@example.com' // sample: put your real address here
const LINKS = [
  { label: 'GitHub', href: 'https://github.com/serdarshen', icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin01Icon }, // sample: your profile URL
]

const COURSES = [
  {
    value: 'writing',
    title: 'Academic Writing in English',
    body: 'From paragraph to essay for B1–B2 writers: thesis statements, evidence, paraphrase and citation, with feedback at every draft.',
  },
  {
    value: 'self',
    title: 'Digital Self-Presentation',
    body: 'Students analyse profiles, audiences and voice, build a fictional persona in Digital Identity Studio and write a reflective blog article about it.',
  },
  {
    value: 'ai',
    title: 'Writing with AI, honestly',
    body: 'A workshop on when AI helps a draft, when it gets in the way of learning, and how to say plainly what you used.',
  },
]

const WORK = [
  { year: '2026', title: 'Building a fictional self: persona design as a writing task', kind: 'Talk' },
  { year: '2025', title: 'Code-meshing in student social media posts', kind: 'Paper' },
  { year: '2025', title: 'Audience awareness in first-year ESL writing', kind: 'Study' },
]

const SECTIONS = [
  { value: 'about', label: 'About' },
  { value: 'teaching', label: 'Teaching' },
  { value: 'research', label: 'Research' },
  { value: 'contact', label: 'Contact' },
]

// ——— Backdrops: plain CSS the glass can see and bend (gradients and hard-edged discs). ———

const HERO_WALL = 'linear-gradient(155deg, #0a84ff 0 24%, #5e5ce6 24% 46%, #bf5af2 46% 66%, #ff375f 66% 84%, #ff9f0a 84%)'

function Disc({ className }: { className: string }) {
  return <span aria-hidden className={`absolute rounded-full ${className}`} />
}

function Section({ id, title, intro, children, backdrop }: { id: string; title: string; intro: string; children: ReactNode; backdrop?: ReactNode }) {
  return (
    <section id={id} className="relative isolate overflow-hidden px-4 py-20 sm:px-8 sm:py-28">
      {backdrop}
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-[var(--muted-foreground)]">{intro}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

export function App() {
  const theme = useTheme()
  const [active, setActive] = useState('about')

  // The tab follows the section in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const s of SECTIONS) {
      const el = document.getElementById(s.value)
      if (el) spy.observe(el)
    }
    return () => spy.disconnect()
  }, [])

  const go = (value: string) => {
    setActive(value)
    document.getElementById(value)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      {/* ——— About ——— */}
      <section id="about" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" style={{ background: HERO_WALL }}>
        <Disc className="-top-16 left-[6%] size-56 bg-[#ffd60a] sm:size-72" />
        <Disc className="top-[34%] right-[4%] size-64 bg-[#30d158] sm:size-96" />
        <Disc className="-bottom-24 left-[28%] size-64 bg-white sm:size-80" />

        <header className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-8">
          <a href="#about" className="text-lg font-semibold tracking-tight text-white drop-shadow-sm">
            {NAME}
          </a>
          <nav className="order-3 w-full overflow-x-auto sm:order-none sm:w-auto" aria-label="Sections">
            <div className="inline-flex rounded-full bg-white p-1 text-neutral-900 shadow-lg shadow-black/10 dark:bg-neutral-900 dark:text-white">
            <GlassTabs aria-label="Sections" options={SECTIONS} value={active} onValueChange={(v) => v && go(v)} />
            </div>
          </nav>
          <GlassButton
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 !px-0"
            icon={<HugeiconsIcon icon={theme === 'dark' ? Sun03Icon : Moon02Icon} />}
            onPointerEnter={warmTheme}
            onFocus={warmTheme}
            onClick={(e) => turnTheme(theme === 'dark' ? 'light' : 'dark', e.currentTarget)}
          />
        </header>

        <div className="relative mx-auto grid w-full max-w-[1120px] flex-1 items-center gap-6 px-4 py-14 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <GlassCard className="p-7 sm:p-10">
            <GlassBadge>Teacher</GlassBadge>
            <h1 className="mt-6 text-[40px] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-[56px]">Hi, I'm Serdar. I teach writing for a connected world.</h1>
            <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed opacity-75 sm:text-lg">
              I help first-year students write clearly in English and think critically about how identity is built online, and I make small, free tools for the classroom.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GlassButton asChild size="lg" material="tinted" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                <a href="#teaching" onClick={(e) => (e.preventDefault(), go('teaching'))}>
                  See my courses
                </a>
              </GlassButton>
              <GlassButton asChild size="lg">
                <a href="#contact" onClick={(e) => (e.preventDefault(), go('contact'))}>
                  Get in touch
                </a>
              </GlassButton>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="flex aspect-square flex-col justify-between p-5">
              <p className="text-sm font-medium opacity-60">Teaching</p>
              <div>
                <p className="text-4xl font-semibold tracking-tight">B1–B2</p>
                <p className="mt-1 text-sm opacity-70">ESL academic writing</p>
              </div>
            </GlassCard>
            <GlassCard className="flex aspect-square flex-col justify-between p-5">
              <p className="text-sm font-medium opacity-60">Persona Lab</p>
              <div>
                <p className="text-4xl font-semibold tracking-tight">17</p>
                <p className="mt-1 text-sm opacity-70">online voices to write in</p>
              </div>
            </GlassCard>
            <GlassCard className="col-span-2 flex items-center gap-4 p-5">
              <span aria-hidden className="size-16 shrink-0 rounded-2xl" style={{ background: 'radial-gradient(circle at 30% 30%, #ffd60a 0 22%, transparent 23%), linear-gradient(135deg, #ff375f, #5e5ce6)' }} />
              <div className="min-w-0">
                <p className="text-sm font-medium opacity-60">Latest tool</p>
                <p className="truncate text-lg font-semibold">Digital Identity Studio</p>
                <p className="text-sm opacity-70">Free, private, in the browser</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ——— Teaching ——— */}
      <Section
        id="teaching"
        title="Teaching"
        intro="Courses built around real writing tasks, plain language and reflection on how we present ourselves online."
        backdrop={
          <>
            <Disc className="top-24 -left-20 -z-10 size-72 bg-[#0a84ff]" />
            <Disc className="right-[-6rem] bottom-10 -z-10 size-80 bg-[#ff9f0a]" />
          </>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <GlassCard className="flex flex-col gap-5 p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <GlassBadge>Tool</GlassBadge>
              <span className="text-sm opacity-60">Made for my classes</span>
            </div>
            <h3 className="text-3xl leading-tight font-semibold tracking-tight">Digital Identity Studio</h3>
            <p className="text-[17px] leading-relaxed opacity-75">
              Students build a fictional social media profile, switch between imagined audiences and reflect on how language, images, emojis and hashtags construct identity. Seventeen voices, fourteen cultural backgrounds,
              nothing stored online.
            </p>
            <div className="mt-auto pt-2">
              <GlassButton asChild material="tinted" size="lg" className="bg-[#5e5ce6] text-white" icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}>
                <a href="https://serusu99.github.io/digital-identity-studio/">Open the studio</a>
              </GlassButton>
            </div>
          </GlassCard>

          <div className="flex items-start">
            <GlassAccordion variant="tiles" defaultValue={['writing']} keepMounted className="w-full max-w-none">
              {COURSES.map((c) => (
                <GlassAccordionItem key={c.value} value={c.value}>
                  <GlassAccordionTrigger>{c.title}</GlassAccordionTrigger>
                  <GlassAccordionContent>{c.body}</GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          </div>
        </div>
      </Section>

      {/* ——— Research ——— */}
      <Section
        id="research"
        title="Research"
        intro="Second language writing, multilingual identity online, and classroom tools for digital literacy."
        backdrop={<Disc className="top-[30%] left-[40%] -z-10 size-96 bg-[#bf5af2]" />}
      >
        <GlassCard className="p-3 sm:p-5">
          <ul>
            {WORK.map((w) => (
              <li key={w.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-current/10 px-3 py-5 last:border-0 sm:grid-cols-[64px_minmax(0,1fr)_auto]">
                <span className="text-xl font-semibold tabular-nums text-[#ff375f]">{w.year}</span>
                <span className="text-lg leading-snug font-medium">{w.title}</span>
                <span className="col-start-2 sm:col-start-auto">
                  <GlassBadge>{w.kind}</GlassBadge>
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
        <p className="mt-4 text-[13px] text-[var(--muted-foreground)]">Sample entries: replace them with your own talks and papers in src/App.tsx.</p>
      </Section>

      {/* ——— Contact ——— */}
      <section id="contact" className="relative isolate overflow-hidden px-4 py-24 sm:px-8 sm:py-32" style={{ background: 'linear-gradient(200deg, #ff9f0a 0 30%, #ff375f 30% 62%, #5e5ce6 62%)' }}>
        <Disc className="top-10 right-[12%] size-52 bg-[#ffd60a]" />
        <Disc className="-bottom-20 left-[8%] size-72 bg-[#0a84ff]" />
        <GlassCard className="relative mx-auto grid max-w-[1120px] gap-8 p-7 sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">Let's talk</h2>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed opacity-75">Happy to hear from students, colleagues and teachers who want to use my tools in their own classes.</p>
            <p className="mt-3 font-medium">{EMAIL}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <GlassActionButton
              size="lg"
              material="tinted"
              className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900"
              icon={<HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />}
              pendingLabel="Copying"
              successLabel="Copied"
              errorLabel="Try again"
              resetAfter={2400}
              onAction={() => navigator.clipboard.writeText(EMAIL)}
            >
              Copy email
            </GlassActionButton>
            {LINKS.map((l) => (
              <GlassButton key={l.label} asChild size="lg" icon={<HugeiconsIcon icon={l.icon} />} iconPosition="start">
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </GlassButton>
            ))}
          </div>
        </GlassCard>
      </section>

      <footer className="px-4 py-10 text-center text-sm text-[var(--muted-foreground)]">
        © {new Date().getFullYear()} {NAME} · Glass components by{' '}
        <a className="underline underline-offset-4" href="https://liquidglass.onemorethink.dev">
          Liquid Glass UI
        </a>{' '}
        (MIT)
      </footer>
    </>
  )
}
