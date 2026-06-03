import { ArrowUpRight, FileDown, Mail } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'
import { profile, sections } from '../data/portfolio'

const navSections = sections.filter((section) =>
  ['top', 'work', 'experience', 'skills', 'focus', 'contact'].includes(section.id),
)

export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070807]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(245,241,232,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(245,241,232,0.045)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(96,242,213,0.12),transparent_34%),linear-gradient(180deg,rgba(7,8,7,0)_0%,#070807_92%)]" />
      <div className="noise-layer" />
    </div>
  )
}

export function SiteNav() {
  const { scrollYProgress } = useScroll()

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#f5f1e8]/10 bg-[#070807]/70 backdrop-blur-xl">
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#60f2d5]"
        style={{ scaleX: scrollYProgress }}
      />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a
          className="font-mono text-sm uppercase tracking-[0.28em] text-[#60f2d5]"
          href="#top"
          data-cursor="link"
        >
          vixotic
        </a>
        <div className="hidden items-center gap-5 text-sm text-[#f5f1e8]/64 md:flex">
          {navSections.map((section) => (
            <a
              key={section.id}
              className="transition hover:text-[#f5f1e8]"
              href={`#${section.id}`}
              data-cursor="link"
            >
              {section.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            className="inline-flex size-10 items-center justify-center border border-[#f5f1e8]/15 text-[#f5f1e8] transition hover:border-[#d9ff61] hover:text-[#d9ff61]"
            href={profile.resumeHref}
            download
            aria-label="Download resume"
            data-cursor="link"
            data-cursor-label="resume"
          >
            <FileDown size={16} />
          </a>
          <a
            className="inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-3 py-2 text-sm text-[#f5f1e8] transition hover:border-[#60f2d5] hover:text-[#60f2d5]"
            href={`mailto:${profile.email}`}
            aria-label="Email Bikram"
            data-cursor="link"
            data-cursor-label="mail"
          >
            <Mail size={16} />
            <span className="hidden sm:inline">Contact</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}
