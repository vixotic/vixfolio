import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { MotionContext } from './motionContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full'

    if (reducedMotion) {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      document.documentElement.classList.remove('lenis-active')
      return
    }

    const lenis = new Lenis({
      duration: 0.72,
      smoothWheel: true,
      wheelMultiplier: 0.96,
      touchMultiplier: 1.18,
      syncTouch: false,
    })

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)

    let snapTimeout = 0
    let isSnapping = false

    const getSectionTops = () =>
      Array.from(document.querySelectorAll<HTMLElement>('main > section')).map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + window.scrollY,
      }))

    const shouldSkipSnap = (scroll: number) => {
      if (window.innerWidth < 900) {
        return true
      }

      const work = document.querySelector<HTMLElement>('#work')
      const experience = document.querySelector<HTMLElement>('#experience')

      if (!work || !experience) {
        return false
      }

      const workTop = work.getBoundingClientRect().top + window.scrollY
      const experienceTop = experience.getBoundingClientRect().top + window.scrollY
      const viewport = window.innerHeight

      return scroll > workTop + viewport * 0.18 && scroll < experienceTop - viewport * 0.25
    }

    const snapToNearestSection = () => {
      if (isSnapping || shouldSkipSnap(lenis.scroll)) {
        return
      }

      const sectionTops = getSectionTops()

      if (sectionTops.length === 0) {
        return
      }

      const nearest = sectionTops.reduce((closest, section) =>
        Math.abs(section.top - lenis.scroll) < Math.abs(closest.top - lenis.scroll) ? section : closest,
      )
      const distance = Math.abs(nearest.top - lenis.scroll)

      if (distance < 18 || distance > window.innerHeight * 0.62) {
        return
      }

      isSnapping = true
      lenis.scrollTo(nearest.top, {
        duration: 0.42,
        lock: true,
        easing: (time) => 1 - (1 - time) ** 3,
        onComplete: () => {
          isSnapping = false
        },
      })
    }

    const queueSectionSnap = () => {
      window.clearTimeout(snapTimeout)
      snapTimeout = window.setTimeout(snapToNearestSection, 130)
    }

    const unsubscribeSnap = lenis.on('scroll', queueSectionSnap)
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)
    document.documentElement.classList.add('lenis-active')

    return () => {
      window.clearTimeout(snapTimeout)
      unsubscribeSnap()
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      document.documentElement.classList.remove('lenis-active')
    }
  }, [reducedMotion])

  return <MotionContext.Provider value={{ reducedMotion }}>{children}</MotionContext.Provider>
}
