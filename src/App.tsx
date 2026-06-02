import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { metrics, profile, projects, skillGroups } from './data/portfolio'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis()

  return (
    <main className="min-h-screen bg-[#070807] text-[#f5f1e8]">
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(245,241,232,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(245,241,232,0.045)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#f5f1e8]/10 bg-[#070807]/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a className="font-mono text-sm uppercase tracking-[0.28em] text-[#60f2d5]" href="#top">
            vixotic
          </a>
          <div className="hidden items-center gap-6 text-sm text-[#f5f1e8]/70 md:flex">
            <a className="hover:text-[#f5f1e8]" href="#work">
              Work
            </a>
            <a className="hover:text-[#f5f1e8]" href="#skills">
              Skills
            </a>
            <a className="hover:text-[#f5f1e8]" href="#contact">
              Contact
            </a>
          </div>
          <a
            className="inline-flex size-10 items-center justify-center border border-[#f5f1e8]/15 text-[#f5f1e8] transition hover:border-[#60f2d5] hover:text-[#60f2d5]"
            href={`mailto:${profile.email}`}
            aria-label="Email Bikram"
          >
            <Mail size={18} />
          </a>
        </nav>
      </header>

      <section
        id="top"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-12 pt-28 md:px-8 md:pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-6xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f1e8]/65">
            <MapPin size={14} />
            {profile.location}
          </div>
          <h1 className="max-w-6xl text-balance text-6xl font-semibold leading-[0.92] md:text-8xl lg:text-[9.5rem]">
            {profile.name}
          </h1>
          <div className="mt-8 grid gap-8 border-t border-[#f5f1e8]/12 pt-8 md:grid-cols-[0.9fr_1.1fr]">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#d9ff61]">
              {profile.title}
            </p>
            <div className="space-y-6">
              <p className="max-w-3xl text-xl leading-8 text-[#f5f1e8]/75 md:text-2xl md:leading-9">
                {profile.intro}
              </p>
              <div className="flex flex-wrap gap-3">
                {profile.links.map((link) => (
                  <a
                    key={link.label}
                    className="inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-4 py-3 text-sm text-[#f5f1e8] transition hover:border-[#60f2d5] hover:text-[#60f2d5]"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-[#f5f1e8]/10 bg-[#f5f1e8]/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-px px-5 py-0 md:grid-cols-4 md:px-8">
          {metrics.map((metric) => (
            <article key={metric.label} className="border-[#f5f1e8]/10 py-8 md:border-l md:px-6">
              <p className="text-5xl font-semibold text-[#60f2d5]">{metric.value}</p>
              <h2 className="mt-4 text-lg font-medium">{metric.label}</h2>
              <p className="mt-3 text-sm leading-6 text-[#f5f1e8]/58">{metric.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#ff8f62]">Featured work</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Systems with dashboards, AI workflows, billing paths, and real performance constraints.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#f5f1e8]/60">
            This section is initialized as a horizontal-scroll surface. The next phase will pin and scrub it with
            GSAP ScrollTrigger.
          </p>
        </div>
        <div className="flex snap-x gap-4 overflow-x-auto pb-5 [scrollbar-color:#60f2d5_transparent]">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="min-h-[360px] w-[82vw] shrink-0 snap-start border border-[#f5f1e8]/12 bg-[#10110f] p-6 md:w-[460px]"
            >
              <div className="flex items-start justify-between gap-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d9ff61]">
                  0{index + 1}
                </p>
                {project.href && (
                  <a
                    className="inline-flex size-9 items-center justify-center border border-[#f5f1e8]/15 transition hover:border-[#60f2d5] hover:text-[#60f2d5]"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name}`}
                  >
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
              <p className="mt-16 text-sm text-[#f5f1e8]/48">{project.type}</p>
              <h3 className="mt-3 text-3xl font-semibold">{project.name}</h3>
              <p className="mt-5 min-h-20 text-base leading-7 text-[#f5f1e8]/66">{project.role}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="border border-[#f5f1e8]/12 px-3 py-2 text-xs text-[#f5f1e8]/68">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="border-y border-[#f5f1e8]/10 py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#60f2d5]">Tech arsenal</p>
          <div className="mt-10 space-y-5">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid gap-4 md:grid-cols-[220px_1fr] md:items-center">
                <h2 className="text-lg font-medium text-[#f5f1e8]/72">{group.label}</h2>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="bg-[#f5f1e8] px-3 py-2 text-sm text-[#070807]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-8">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#d9ff61]">Contact</p>
        <div>
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            Let&apos;s build systems that survive real usage.
          </h2>
          <a
            className="mt-8 inline-flex items-center gap-3 border border-[#60f2d5] px-5 py-4 text-[#60f2d5] transition hover:bg-[#60f2d5] hover:text-[#070807]"
            href={`mailto:${profile.email}`}
          >
            <Mail size={18} />
            {profile.email}
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
