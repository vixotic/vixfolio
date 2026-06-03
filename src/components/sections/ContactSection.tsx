import { ArrowUpRight, FileDown, Mail } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { profile, socialLinks } from '../../data/portfolio'
import { gsap } from '../../lib/gsap'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function ContactSection() {
  const { reducedMotion } = useMotionPreferences()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-word]', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const words = ['Let', 'systems', 'survive', 'real', 'usage.']

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden px-5 py-24 md:flex md:h-screen md:min-h-0 md:items-center md:px-8 md:py-16"
      data-cursor-zone="trail"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.75fr_1.25fr]">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#d9ff61]">Contact</p>
        <div>
          <h2 className="overflow-hidden text-5xl font-semibold leading-[0.95] md:text-8xl">
            {words.map((word) => (
              <span key={word} className="mr-4 inline-block overflow-hidden">
                <span data-contact-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-3 border border-[#60f2d5] px-5 py-4 text-[#60f2d5] transition hover:bg-[#60f2d5] hover:text-[#070807]"
              href={`mailto:${profile.email}`}
              data-cursor="link"
              data-cursor-label="mail"
            >
              <Mail size={18} />
              {profile.email}
            </a>
            <a
              className="inline-flex items-center gap-3 border border-[#d9ff61] px-5 py-4 text-[#d9ff61] transition hover:bg-[#d9ff61] hover:text-[#070807]"
              href={profile.resumeHref}
              download
              data-cursor="link"
              data-cursor-label="resume"
            >
              <FileDown size={18} />
              Resume
            </a>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#f5f1e8]/15 px-5 py-4 text-[#f5f1e8]/74 transition hover:border-[#f5f1e8]/45 hover:text-[#f5f1e8]"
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
    </section>
  )
}
