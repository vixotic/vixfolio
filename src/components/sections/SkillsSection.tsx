import { useEffect, useRef } from 'react'
import { skillGroups } from '../../data/portfolio'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function SkillsSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const tweens = gsap.utils.toArray<HTMLElement>('[data-marquee-track]').map((track, index) =>
        gsap.to(track, {
          xPercent: index % 2 === 0 ? -50 : 50,
          repeat: -1,
          duration: 34 + index * 4,
          ease: 'none',
        }),
      )

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocityBoost = Math.min(2.4, Math.abs(self.getVelocity()) / 1800)
          tweens.forEach((tween) => tween.timeScale(1 + velocityBoost))
        },
        onLeave: () => tweens.forEach((tween) => tween.timeScale(1)),
        onLeaveBack: () => tweens.forEach((tween) => tween.timeScale(1)),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="flex flex-col justify-center overflow-hidden border-y border-[#f5f1e8]/10 py-20 md:h-screen md:min-h-0 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#60f2d5]">Tech arsenal</p>
        <h2 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
          Tools I use to ship production systems, not just polished mockups.
        </h2>
      </div>
      <div className="mt-10 space-y-3">
        {skillGroups.map((group, index) => (
          <div key={group.label} className="marquee-row">
            <div
              className="flex w-max gap-3 whitespace-nowrap will-change-transform"
              data-marquee-track
              style={{ transform: index % 2 === 0 ? 'translateX(0)' : 'translateX(-50%)' }}
            >
              {[...group.items, ...group.items, ...group.items, ...group.items].map((item, itemIndex) => (
                <span
                  key={`${group.label}-${item}-${itemIndex}`}
                  className="inline-flex items-center gap-3 border border-[#f5f1e8]/12 bg-[#f5f1e8]/[0.035] px-5 py-3 text-sm text-[#f5f1e8]/74"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5f1e8]/36">{group.label}</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
