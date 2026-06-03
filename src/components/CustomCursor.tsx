import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { CursorMode } from '../data/portfolio'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

type TrailPoint = {
  id: number
  x: number
  y: number
}

const cursorModes = new Set<CursorMode>(['default', 'link', 'project', 'trail', 'invert', 'hidden'])

function normalizeCursorMode(value: string | undefined, hasTrailZone: boolean): CursorMode {
  if (value && cursorModes.has(value as CursorMode)) {
    return value as CursorMode
  }

  return hasTrailZone ? 'trail' : 'default'
}

function buildCursorPath(points: TrailPoint[]) {
  return points.map((point) => `${point.x},${point.y}`).join(' ')
}

function getOffsetPoint(points: TrailPoint[], index: number, direction: 1 | -1) {
  const point = points[index]
  const previous = points[index - 1] ?? point
  const next = points[index + 1] ?? point
  const dx = next.x - previous.x || 1
  const dy = next.y - previous.y || 0
  const distance = Math.hypot(dx, dy) || 1
  const offset = 9

  return {
    x: point.x + (-dy / distance) * offset * direction,
    y: point.y + (dx / distance) * offset * direction,
  }
}

function snapToGrid(value: number) {
  return Math.round(value / 7) * 7
}

function buildGeometricPath(points: TrailPoint[], direction: 1 | -1) {
  if (points.length === 0) {
    return ''
  }

  const first = getOffsetPoint(points, 0, direction)
  const commands = [`M ${snapToGrid(first.x)} ${snapToGrid(first.y)}`]

  for (let index = 1; index < points.length; index += 1) {
    const previous = getOffsetPoint(points, index - 1, direction)
    const next = getOffsetPoint(points, index, direction)
    const dx = next.x - previous.x
    const dy = next.y - previous.y

    if (Math.abs(dx) > Math.abs(dy)) {
      commands.push(`L ${snapToGrid(next.x)} ${snapToGrid(previous.y)}`)
    } else {
      commands.push(`L ${snapToGrid(previous.x)} ${snapToGrid(next.y)}`)
    }

    commands.push(`L ${snapToGrid(next.x)} ${snapToGrid(next.y)}`)
  }

  return commands.join(' ')
}

export function CustomCursor() {
  const { reducedMotion } = useMotionPreferences()
  const [coarsePointer, setCoarsePointer] = useState(() => {
    if (typeof window === 'undefined') {
      return true
    }

    return window.matchMedia('(pointer: coarse)').matches
  })
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [label, setLabel] = useState('')
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const x = useSpring(rawX, { stiffness: 700, damping: 45, mass: 0.35 })
  const y = useSpring(rawY, { stiffness: 700, damping: 45, mass: 0.35 })
  const lastTrailAt = useRef(0)
  const trailId = useRef(0)
  const timers = useRef<number[]>([])
  const enabled = !coarsePointer && !reducedMotion

  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse)')
    const updatePointer = () => setCoarsePointer(query.matches)

    query.addEventListener('change', updatePointer)

    return () => {
      query.removeEventListener('change', updatePointer)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }

    document.documentElement.classList.add('has-custom-cursor')

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) {
      return
    }

    const addTrailPoint = (clientX: number, clientY: number) => {
      const id = trailId.current + 1
      trailId.current = id
      const point = {
        id,
        x: clientX,
        y: clientY,
      } satisfies TrailPoint

      setTrail((points) => [...points, point].slice(-16))

      const timeout = window.setTimeout(() => {
        setTrail((points) => points.filter((point) => point.id !== id))
      }, 520)

      timers.current.push(timeout)
    }

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX)
      rawY.set(event.clientY)
      setVisible(true)

      const target = event.target instanceof Element ? event.target : null
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]')
      const trailZone = target?.closest<HTMLElement>('[data-cursor-zone="trail"]')
      const nextMode = normalizeCursorMode(cursorTarget?.dataset.cursor, Boolean(trailZone))

      setMode(nextMode)
      setLabel(cursorTarget?.dataset.cursorLabel ?? '')

      if ((nextMode === 'trail' || trailZone) && performance.now() - lastTrailAt.current > 62) {
        lastTrailAt.current = performance.now()
        addTrailPoint(event.clientX, event.clientY)
      }
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('mouseenter', handleMouseEnter)
      timers.current.forEach((timeout) => window.clearTimeout(timeout))
      timers.current = []
    }
  }, [enabled, rawX, rawY])

  if (!enabled) {
    return null
  }

  return (
    <>
      <motion.svg
        aria-hidden="true"
        className="cursor-trail-line"
        animate={{ opacity: mode === 'trail' && trail.length > 1 ? 1 : 0 }}
      >
        <path className="cursor-trail-line__edge cursor-trail-line__edge--top" d={buildGeometricPath(trail, 1)} />
        <polyline className="cursor-trail-line__center" points={buildCursorPath(trail)} />
        <path className="cursor-trail-line__edge cursor-trail-line__edge--bottom" d={buildGeometricPath(trail, -1)} />
      </motion.svg>

      <motion.div
        aria-hidden="true"
        className={`custom-cursor custom-cursor--${mode}`}
        animate={{ opacity: visible && mode !== 'hidden' ? 1 : 0 }}
        style={{ x, y }}
      >
        <span className="custom-cursor__ring" />
        <span className="custom-cursor__dot" />
        <AnimatePresence>
          {label && mode !== 'hidden' && (
            <motion.span
              key={label}
              className="custom-cursor__label"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
