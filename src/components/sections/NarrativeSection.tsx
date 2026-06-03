import { useEffect, useRef } from 'react'
import { narrativePillars, profile } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function NarrativeSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)
  const statementWords = profile.statement.split(' ')

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-narrative-line]', {
        y: 44,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })

      gsap.from('[data-pillar-card]', {
        y: 26,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-pillar-grid]',
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="narrative"
      ref={sectionRef}
      className="relative border-y border-[#f5f1e8]/10 bg-[#0c0d0b] px-5 py-24 md:flex md:h-screen md:min-h-0 md:items-center md:px-8 md:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#d9ff61]">Systems, not screens</p>
        </div>
        <div>
          <h2 className="max-w-5xl text-balance text-4xl font-semibold leading-tight md:text-5xl">
            {statementWords.map((word, index) => (
              <span key={`${word}-${index}`} data-narrative-line className="mr-3 inline-block">
                {word}
              </span>
            ))}
          </h2>
          <div data-pillar-grid className="mt-10 grid gap-4 md:grid-cols-2">
            {narrativePillars.map((pillar, index) => (
              <article key={pillar.label} data-pillar-card className="border border-[#f5f1e8]/12 bg-[#f5f1e8]/[0.035] p-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#60f2d5]">0{index + 1}</p>
                <h3 className="mt-6 text-2xl font-semibold">{pillar.label}</h3>
                <p className="mt-4 text-sm leading-6 text-[#f5f1e8]/62">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
