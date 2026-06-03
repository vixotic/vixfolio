import { ArrowUpRight, FileDown, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { profile, socialLinks } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

const InteractiveObject = lazy(() =>
  import('../InteractiveObject').then((module) => ({ default: module.InteractiveObject })),
)

export function HeroSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || window.innerWidth < 900) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.to('[data-hero-content]', {
        yPercent: -8,
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=55%',
          scrub: 0.45,
          pin: true,
          pinSpacing: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-end overflow-hidden px-5 pb-12 pt-28 md:h-screen md:min-h-0 md:px-8 md:pb-14"
      data-cursor-zone="trail"
    >
      <Suspense fallback={<div className="absolute right-0 top-24 h-[68vh] w-[48vw]" aria-hidden="true" />}>
        <InteractiveObject
          variant="orbital"
          label="Interactive orbital system object"
          className="pointer-events-auto absolute right-[-18vw] top-20 h-[40vh] w-[76vw] opacity-25 md:right-[-5vw] md:top-24 md:h-[52vh] md:w-[32vw] md:opacity-[0.44]"
          accent="#60f2d5"
          secondary="#d9ff61"
        />
      </Suspense>
      <div className="relative z-10 mx-auto w-full max-w-7xl" data-hero-content>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-6xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f1e8]/65">
            <MapPin size={14} />
            {profile.location}
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-[#d9ff61]/90">portfolio / {profile.handle}</p>
          <h1 className="mt-5 max-w-6xl text-balance text-6xl font-semibold leading-[0.88] text-[#f5f1e8] md:text-8xl lg:text-[6.8rem] xl:text-[7.6rem]">
            {profile.name}
          </h1>
          <div className="mt-8 grid gap-8 border-t border-[#f5f1e8]/12 pt-8 md:grid-cols-[0.9fr_1.1fr]">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#60f2d5]">{profile.title}</p>
            <div className="space-y-6">
              <p className="max-w-3xl text-xl leading-8 text-[#f5f1e8]/75 md:text-2xl md:leading-9">{profile.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 border border-[#d9ff61] px-4 py-3 text-sm text-[#d9ff61] transition hover:bg-[#d9ff61] hover:text-[#070807]"
                  href={profile.resumeHref}
                  download
                  data-cursor="link"
                  data-cursor-label="resume"
                >
                  Resume
                  <FileDown size={16} />
                </a>
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    className="inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-4 py-3 text-sm text-[#f5f1e8] transition hover:border-[#60f2d5] hover:text-[#60f2d5]"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    data-cursor-label={link.label}
                  >
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
