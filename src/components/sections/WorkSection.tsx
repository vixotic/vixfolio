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
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d9ff61]">Milestone 0{index + 1}</p>
            <span className="mt-3 block h-2 w-2 bg-[#60f2d5]" />
          </div>
          {project.href && (
            <span
              className="inline-flex size-9 items-center justify-center border border-[#f5f1e8]/15 transition group-hover:border-[#60f2d5] group-hover:text-[#60f2d5]"
              aria-hidden="true"
            >
              <ArrowUpRight size={17} />
            </span>
          )}
        </div>
        <p className="mt-8 text-xs uppercase tracking-[0.12em] text-[#f5f1e8]/48 md:mt-6">{project.type}</p>
        <h3 className="mt-3 text-2xl font-semibold md:text-[1.85rem]">{project.name}</h3>
        <p className="journey-card__problem mt-4 text-sm leading-6 text-[#f5f1e8]/62">{project.problem}</p>
        <p className="journey-card__role mt-4 text-sm leading-6 text-[#f5f1e8]/78 md:mt-3">{project.role}</p>
      </div>
      <div>
        <p className="journey-card__impact border-l border-[#60f2d5] pl-4 text-sm leading-6 text-[#60f2d5]/90 md:leading-5">{project.impact}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="journey-card__chip border border-[#f5f1e8]/12 px-3 py-2 text-xs text-[#f5f1e8]/68">
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  )

  const cardClasses =
    'journey-card group flex h-[600px] w-[86vw] max-w-[520px] shrink-0 snap-start flex-col justify-between overflow-hidden border border-[#f5f1e8]/12 bg-[#10110f] p-6 text-left transition hover:border-[#60f2d5]/60 md:h-[min(52vh,390px)] md:w-[min(36vw,430px)] md:p-5'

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
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current || window.innerWidth < 900) {
      return
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current

      if (!track) {
        return
      }

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + Math.min(window.innerWidth * 0.14, 160))

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      gsap.from('[data-work-heading]', {
        y: 24,
        opacity: 0,
        duration: 0.55,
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
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden px-5 py-20 md:flex md:h-screen md:min-h-0 md:items-center md:px-8 md:py-0"
      data-cursor-zone="trail"
    >
      <div className="mx-auto w-full max-w-7xl md:py-12">
        <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end" data-work-heading>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#ff8f62]">Featured work</p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-[2.8rem]">
              Systems with dashboards, AI workflows, billing paths, and real performance constraints.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#f5f1e8]/60">
            A production path from hospital operations to AI-assisted workflows and product architecture.
          </p>
        </div>

        <div className="journey-progress mb-3 h-px w-full origin-left bg-[#f5f1e8]/12">
          <div ref={progressRef} className="h-full origin-left scale-x-0 bg-[#60f2d5]" />
        </div>

        <div className="relative overflow-x-auto pb-5 md:overflow-visible md:pb-0">
          <div className="journey-rail" aria-hidden="true" />
          <div ref={trackRef} className="work-track relative z-10 flex w-max snap-x gap-4 pr-5 md:gap-5 md:pr-[18vw]">
            {caseStudies.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
