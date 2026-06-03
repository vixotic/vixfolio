import { useEffect, useRef } from 'react'
import { experience } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function ExperienceSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-experience-item]', {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-y border-[#f5f1e8]/10 bg-[#11120f] px-5 py-24 md:flex md:h-screen md:min-h-0 md:items-center md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#ff8f62]">Experience</p>
        <div className="mt-10 space-y-8">
          {experience.map((item) => (
            <article key={item.company} className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]" data-experience-item>
              <div>
                <h2 className="text-4xl font-semibold md:text-6xl">{item.company}</h2>
                <p className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-[#f5f1e8]/52">
                  {item.location} / {item.dates}
                </p>
              </div>
              <div className="border-t border-[#f5f1e8]/12 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#d9ff61]">{item.progression}</p>
                <p className="mt-5 text-xl leading-8 text-[#f5f1e8]/76">{item.summary}</p>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#60f2d5]">Systems owned</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-[#f5f1e8]/62">
                      {item.systems.map((system) => (
                        <li key={system}>{system}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#60f2d5]">Impact</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-[#f5f1e8]/62">
                      {item.impact.map((impact) => (
                        <li key={impact}>{impact}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
