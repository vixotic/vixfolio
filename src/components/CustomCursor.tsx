import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { CursorMode } from '../data/portfolio'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

type TrailPoint = {
  id: number
  x: number
  y: number
}

type TrailSegment = {
  id: string
  from: TrailPoint
  to: TrailPoint
  progress: number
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

function buildTrailSegments(points: TrailPoint[]) {
  if (points.length < 2) {
    return [] satisfies TrailSegment[]
  }

  return points.slice(1).map((point, index) => ({
    id: `${points[index].id}-${point.id}`,
    from: points[index],
    to: point,
    progress: (index + 1) / (points.length - 1),
  }))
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

function formatPoint(value: number) {
  return Number(value.toFixed(1))
}

function buildAngularPath(points: TrailPoint[], direction: 1 | -1) {
  if (points.length === 0) {
    return ''
  }

  const first = getOffsetPoint(points, 0, direction)
  const commands = [`M ${formatPoint(first.x)} ${formatPoint(first.y)}`]

  for (let index = 1; index < points.length; index += 1) {
    const previous = getOffsetPoint(points, index - 1, direction)
    const next = getOffsetPoint(points, index, direction)
    const dx = next.x - previous.x
    const dy = next.y - previous.y
    const distance = Math.hypot(dx, dy)

    if (distance < 5) {
      commands.push(`L ${formatPoint(next.x)} ${formatPoint(next.y)}`)
      continue
    }

    const bend = Math.min(18, distance * 0.22) * direction
    const xSign = Math.sign(dx) || direction
    const ySign = Math.sign(dy) || -direction
    const joint = {
      x: previous.x + dx * 0.56 + ySign * bend,
      y: previous.y + dy * 0.44 - xSign * bend,
    }

    commands.push(`L ${formatPoint(joint.x)} ${formatPoint(joint.y)}`)
    commands.push(`L ${formatPoint(next.x)} ${formatPoint(next.y)}`)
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

  const trailSegments = buildTrailSegments(trail)

  return (
    <>
      <motion.svg
        aria-hidden="true"
        className="cursor-trail-line"
        animate={{ opacity: mode === 'trail' && trail.length > 1 ? 1 : 0 }}
      >
        <path className="cursor-trail-line__edge cursor-trail-line__edge--top" d={buildAngularPath(trail, 1)} />
        <polyline className="cursor-trail-line__center-glow" points={buildCursorPath(trail)} />
        {trailSegments.map((segment) => (
          <line
            key={segment.id}
            className="cursor-trail-line__center-segment"
            x1={segment.from.x}
            y1={segment.from.y}
            x2={segment.to.x}
            y2={segment.to.y}
            style={{
              opacity: 0.18 + segment.progress * 0.74,
              strokeWidth: 0.45 + segment.progress * 1.7,
            }}
          />
        ))}
        <path className="cursor-trail-line__edge cursor-trail-line__edge--bottom" d={buildAngularPath(trail, -1)} />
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
