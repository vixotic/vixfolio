import { useEffect, useRef } from 'react'
import { metrics } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function MetricsSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>('[data-metric-counter]')

      counters.forEach((counter) => {
        const countTo = Number(counter.dataset.countTo ?? 0)
        const suffix = counter.dataset.suffix ?? ''
        const counterState = { value: 0 }

        gsap.to(counterState, {
          value: countTo,
          ease: 'none',
          scrollTrigger: {
            trigger: counter,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.45,
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(counterState.value)}${suffix}`
          },
        })
      })

      gsap.from('[data-metric-card]', {
        y: 34,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#f5f1e8]/10 bg-[#f5f1e8]/[0.03] px-5 md:flex md:h-screen md:min-h-0 md:items-center md:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-px py-0 md:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} data-metric-card className="border-[#f5f1e8]/10 py-9 md:border-l md:px-6">
            <p
              className="text-5xl font-semibold text-[#60f2d5] md:text-6xl"
              data-metric-counter
              data-count-to={metric.countTo}
              data-suffix={metric.suffix}
            >
              {metric.value}
            </p>
            <h2 className="mt-4 text-lg font-medium">{metric.label}</h2>
            <p className="mt-3 text-sm leading-6 text-[#f5f1e8]/58">{metric.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
