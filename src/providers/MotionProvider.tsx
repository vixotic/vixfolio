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
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.25,
      syncTouch: false,
    })

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)
    document.documentElement.classList.add('lenis-active')

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      document.documentElement.classList.remove('lenis-active')
    }
  }, [reducedMotion])

  return <MotionContext.Provider value={{ reducedMotion }}>{children}</MotionContext.Provider>
}
