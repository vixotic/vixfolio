import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { caseStudies } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

type ProjectCardProps = {
  project: (typeof caseStudies)[number]
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const content = (
    <>
      <div>
        <div className="flex items-start justify-between gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d9ff61]">0{index + 1}</p>
          {project.href && (
            <span
              className="inline-flex size-10 items-center justify-center border border-[#f5f1e8]/15 transition group-hover:border-[#60f2d5] group-hover:text-[#60f2d5]"
              aria-hidden="true"
            >
              <ArrowUpRight size={17} />
            </span>
          )}
        </div>
        <p className="mt-16 text-sm text-[#f5f1e8]/48">{project.type}</p>
        <h3 className="mt-3 text-3xl font-semibold md:text-4xl">{project.name}</h3>
        <p className="mt-6 text-sm leading-6 text-[#f5f1e8]/62">{project.problem}</p>
        <p className="mt-5 text-sm leading-6 text-[#f5f1e8]/78">{project.role}</p>
      </div>
      <div>
        <p className="border-l border-[#60f2d5] pl-4 text-sm leading-6 text-[#60f2d5]/90">{project.impact}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="border border-[#f5f1e8]/12 px-3 py-2 text-xs text-[#f5f1e8]/68">
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  )

  const cardClasses =
    'group flex min-h-[520px] w-[86vw] max-w-[520px] shrink-0 snap-start flex-col justify-between border border-[#f5f1e8]/12 bg-[#10110f] p-6 text-left transition hover:border-[#60f2d5]/60 md:w-[520px]'

  if (project.href) {
    return (
      <a
        className={cardClasses}
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.name}`}
        data-cursor="project"
        data-cursor-label={`open ${project.name}`}
      >
        {content}
      </a>
    )
  }

  return (
    <article className={cardClasses} data-cursor="invert" data-cursor-label="internal work">
      {content}
    </article>
  )
}

export function WorkSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current || window.innerWidth < 900) {
      return
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current

      if (!track) {
        return
      }

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80)

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 0.9,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      gsap.from('[data-work-heading]', {
        y: 36,
        opacity: 0,
        duration: 0.7,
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
    <section id="work" ref={sectionRef} className="relative overflow-hidden px-5 py-24 md:px-8 md:py-28" data-cursor-zone="trail">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end" data-work-heading>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#ff8f62]">Featured work</p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
              Systems with dashboards, AI workflows, billing paths, and real performance constraints.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#f5f1e8]/60">
            Scroll drives the work lane on desktop. Mobile keeps a native horizontal surface so the section stays usable.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto pb-5 md:overflow-visible">
        <div ref={trackRef} className="work-track flex w-max snap-x gap-4 pr-5 md:pr-[12vw]">
          {caseStudies.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
