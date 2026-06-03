import { useEffect, useRef, useState } from 'react'
import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  TorusKnotGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
  type Texture,
} from 'three'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

type InteractiveObjectProps = {
  variant: 'orbital' | 'tech-stack'
  label: string
  className?: string
  accent?: string
  secondary?: string
}

type TechNode = {
  label: string
  color: string
  lane: 'frontend' | 'backend' | 'data' | 'ops' | 'ai'
}

type FocusItem = {
  group: Group
  label: string
  mesh: Mesh<SphereGeometry, MeshBasicMaterial>
  sprite: Sprite
  targetRotationX: number
  targetRotationY: number
}

type ControlApi = {
  focus: (index: number) => void
  reset: () => void
  zoomIn: () => void
  zoomOut: () => void
}

const techNodes: TechNode[] = [
  { label: 'React', color: '#60f2d5', lane: 'frontend' },
  { label: 'TypeScript', color: '#4f8cff', lane: 'frontend' },
  { label: 'NestJS', color: '#ff8f62', lane: 'backend' },
  { label: 'MongoDB', color: '#d9ff61', lane: 'data' },
  { label: 'Redis', color: '#ff5f7e', lane: 'data' },
  { label: 'Docker', color: '#78a6ff', lane: 'ops' },
  { label: 'LLMs', color: '#f5f1e8', lane: 'ai' },
]

function createLabelSprite(label: string, color: string) {
  const canvas = document.createElement('canvas')
  const scale = Math.min(window.devicePixelRatio || 1, 1.5)
  canvas.width = 256 * scale
  canvas.height = 82 * scale

  const context = canvas.getContext('2d')

  if (context) {
    context.scale(scale, scale)
    context.clearRect(0, 0, 256, 82)
    context.fillStyle = 'rgba(7, 8, 7, 0.82)'
    context.strokeStyle = color
    context.lineWidth = 2
    context.beginPath()
    context.roundRect(8, 18, 240, 46, 8)
    context.fill()
    context.stroke()
    context.font = '700 20px Space Grotesk, Arial, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillStyle = '#f5f1e8'
    context.fillText(label, 128, 42)
  }

  const texture = new CanvasTexture(canvas)
  const sprite = new Sprite(
    new SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0.9,
    }),
  )
  sprite.scale.set(1.05, 0.34, 1)

  return sprite
}

function addOrbitalObject(group: Group, accent: string, secondary: string) {
  const core = new Mesh(
    new TorusKnotGeometry(1.02, 0.25, 96, 14),
    new MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.92,
    }),
  )

  const shell = new LineSegments(
    new EdgesGeometry(new IcosahedronGeometry(1.88, 1)),
    new LineBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.72,
    }),
  )

  const points = new Float32Array(108 * 3)

  for (let index = 0; index < 108; index += 1) {
    const radius = 2.28 + Math.sin(index * 1.3) * 0.22
    const theta = index * 0.78
    const phi = Math.acos(2 * ((index % 54) / 54) - 1)

    points[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
    points[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    points[index * 3 + 2] = radius * Math.cos(phi)
  }

  const particleGeometry = new BufferGeometry()
  particleGeometry.setAttribute('position', new BufferAttribute(points, 3))

  const particles = new Points(
    particleGeometry,
    new PointsMaterial({
      color: '#f5f1e8',
      size: 0.026,
      transparent: true,
      opacity: 0.42,
    }),
  )

  group.add(core, shell, particles)

  return [] satisfies FocusItem[]
}

function addTechStackObject(group: Group, accent: string, secondary: string) {
  const focusItems: FocusItem[] = []

  const core = new Mesh(
    new OctahedronGeometry(0.72, 0),
    new MeshBasicMaterial({
      color: accent,
    }),
  )

  const coreWire = new LineSegments(
    new EdgesGeometry(new BoxGeometry(1.85, 1.85, 1.85)),
    new LineBasicMaterial({ color: secondary, transparent: true, opacity: 0.72 }),
  )
  coreWire.rotation.set(0.18, 0.45, 0.28)

  const rings = [
    new Mesh(new TorusGeometry(1.35, 0.018, 8, 72), new MeshBasicMaterial({ color: '#60f2d5' })),
    new Mesh(new TorusGeometry(1.85, 0.014, 8, 88), new MeshBasicMaterial({ color: '#ff8f62' })),
    new Mesh(new TorusGeometry(2.35, 0.012, 8, 96), new MeshBasicMaterial({ color: '#f5f1e8' })),
  ]

  rings[0].rotation.set(1.22, 0.16, 0.42)
  rings[1].rotation.set(1.5, 0.38, -0.28)
  rings[2].rotation.set(1.34, -0.3, 0.1)

  group.add(core, coreWire, ...rings)

  techNodes.forEach((node, index) => {
    const angle = (index / techNodes.length) * Math.PI * 2
    const y = index % 2 === 0 ? 0.44 : -0.42
    const radius = node.lane === 'frontend' ? 2.2 : node.lane === 'ai' ? 1.72 : 2.48
    const position = new Vector3(Math.sin(angle) * radius, y, Math.cos(angle) * 1.24)
    const nodeGroup = new Group()
    nodeGroup.position.copy(position)

    const mesh = new Mesh(
      new SphereGeometry(0.2, 24, 12),
      new MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.92,
      }),
    )

    const cage = new LineSegments(
      new EdgesGeometry(new BoxGeometry(0.46, 0.46, 0.46)),
      new LineBasicMaterial({ color: node.color, transparent: true, opacity: 0.68 }),
    )
    cage.rotation.set(0.38, 0.2, 0.62)

    const linkGeometry = new BufferGeometry()
    linkGeometry.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, position.x, position.y, position.z]), 3))
    const link = new Line(
      linkGeometry,
      new LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.26,
      }),
    )

    const sprite = createLabelSprite(node.label, node.color)
    sprite.position.set(position.x * 1.08, position.y + 0.38, position.z * 1.08)

    nodeGroup.add(mesh, cage)
    group.add(link, nodeGroup, sprite)

    focusItems.push({
      group: nodeGroup,
      label: node.label,
      mesh,
      sprite,
      targetRotationX: y > 0 ? -0.16 : 0.16,
      targetRotationY: -angle,
    })
  })

  return focusItems
}

function disposeMaterial(material: Material) {
  const texture = (material as Material & { map?: Texture | null }).map
  texture?.dispose()
  material.dispose()
}

function disposeObject(object: Object3D) {
  if ('geometry' in object && object.geometry instanceof BufferGeometry) {
    object.geometry.dispose()
  }

  if ('material' in object) {
    const material = object.material

    if (Array.isArray(material)) {
      material.forEach(disposeMaterial)
    } else if (material instanceof Object) {
      disposeMaterial(material as Material)
    }
  }
}

export function InteractiveObject({
  variant,
  label,
  className,
  accent = '#60f2d5',
  secondary = '#ff8f62',
}: InteractiveObjectProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const activeFocusRef = useRef<number | null>(null)
  const controlsRef = useRef<ControlApi | null>(null)
  const { reducedMotion } = useMotionPreferences()
  const [activeFocus, setActiveFocus] = useState<number | null>(null)

  useEffect(() => {
    activeFocusRef.current = activeFocus
  }, [activeFocus])

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) {
      return
    }

    const scene = new Scene()
    const camera = new PerspectiveCamera(42, 1, 0.1, 100)
    const baseZoom = variant === 'tech-stack' ? 5.75 : 5.15
    const minZoom = variant === 'tech-stack' ? 3.05 : 3.25
    const maxZoom = variant === 'tech-stack' ? 8.2 : 7.2
    let zoom = baseZoom
    let targetZoom = baseZoom
    camera.position.set(0, 0.15, zoom)

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.45))
    renderer.domElement.dataset.threeObject = variant
    renderer.domElement.setAttribute('aria-label', label)

    mount.appendChild(renderer.domElement)

    const group = new Group()
    const focusItems = variant === 'orbital' ? addOrbitalObject(group, accent, secondary) : addTechStackObject(group, accent, secondary)
    scene.add(group)

    const currentRotation = new Vector2(variant === 'tech-stack' ? 0.08 : 0.12, 0)
    const targetRotation = currentRotation.clone()
    const pointer = {
      active: false,
      lastX: 0,
      lastY: 0,
      lastInteraction: 0,
      pointerId: -1,
    }
    let isVisible = true

    const clampZoom = (value: number) => MathUtils.clamp(value, minZoom, maxZoom)
    const markInteraction = () => {
      pointer.lastInteraction = performance.now()
    }
    const resetView = () => {
      activeFocusRef.current = null
      setActiveFocus(null)
      targetRotation.set(variant === 'tech-stack' ? 0.08 : 0.12, 0)
      targetZoom = baseZoom
      markInteraction()
    }

    controlsRef.current = {
      focus: (index: number) => {
        activeFocusRef.current = index
        targetZoom = clampZoom(3.5)
        markInteraction()
      },
      reset: resetView,
      zoomIn: () => {
        targetZoom = clampZoom(targetZoom - 0.55)
        markInteraction()
      },
      zoomOut: () => {
        targetZoom = clampZoom(targetZoom + 0.55)
        markInteraction()
      },
    }

    const handlePointerDown = (event: PointerEvent) => {
      pointer.active = true
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
      pointer.pointerId = event.pointerId
      markInteraction()
      renderer.domElement.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointer.active) {
        return
      }

      const deltaX = event.clientX - pointer.lastX
      const deltaY = event.clientY - pointer.lastY
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
      activeFocusRef.current = null
      setActiveFocus(null)
      targetRotation.y += deltaX * 0.008
      targetRotation.x = MathUtils.clamp(targetRotation.x + deltaY * 0.006, -0.72, 0.72)
      markInteraction()
    }

    const handlePointerUp = () => {
      pointer.active = false
      pointer.pointerId = -1
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      targetZoom = clampZoom(targetZoom + event.deltaY * 0.0045)
      markInteraction()
    }

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()
      const safeWidth = Math.max(1, width)
      const safeHeight = Math.max(1, height)

      camera.aspect = safeWidth / safeHeight
      camera.updateProjectionMatrix()
      renderer.setSize(safeWidth, safeHeight, false)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)
    resize()

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting)
      },
      { rootMargin: '160px' },
    )
    visibilityObserver.observe(mount)

    renderer.domElement.addEventListener('pointerdown', handlePointerDown)
    renderer.domElement.addEventListener('pointermove', handlePointerMove)
    renderer.domElement.addEventListener('pointerup', handlePointerUp)
    renderer.domElement.addEventListener('pointercancel', handlePointerUp)
    renderer.domElement.addEventListener('dblclick', resetView)
    renderer.domElement.addEventListener('wheel', handleWheel, { passive: false })

    renderer.setAnimationLoop(() => {
      if (!isVisible) {
        return
      }

      const focusedItem = activeFocusRef.current === null ? undefined : focusItems[activeFocusRef.current]
      const idle = performance.now() - pointer.lastInteraction > 900

      if (focusedItem) {
        targetRotation.x = focusedItem.targetRotationX
        targetRotation.y = focusedItem.targetRotationY
      } else if (!reducedMotion && idle && !pointer.active) {
        targetRotation.y += variant === 'orbital' ? 0.0032 : 0.0022
        targetRotation.x += Math.sin(performance.now() * 0.0007) * 0.0004
      }

      currentRotation.x = MathUtils.lerp(currentRotation.x, targetRotation.x, 0.09)
      currentRotation.y = MathUtils.lerp(currentRotation.y, targetRotation.y, 0.09)
      group.rotation.set(currentRotation.x, currentRotation.y, 0)

      zoom = MathUtils.lerp(zoom, targetZoom, 0.11)
      camera.position.z = zoom
      camera.lookAt(0, 0, 0)

      focusItems.forEach((item, index) => {
        const activeIndex = activeFocusRef.current
        const isActive = activeIndex === index
        const targetScale = activeIndex === null ? 1 : isActive ? 1.45 : 0.66
        const targetOpacity = activeIndex === null || isActive ? 0.9 : 0.32

        item.group.scale.setScalar(MathUtils.lerp(item.group.scale.x, targetScale, 0.12))
        item.mesh.material.opacity = MathUtils.lerp(item.mesh.material.opacity, targetOpacity, 0.12)
        item.sprite.material.opacity = MathUtils.lerp(item.sprite.material.opacity, targetOpacity, 0.12)
      })

      renderer.render(scene, camera)
    })

    return () => {
      controlsRef.current = null
      renderer.setAnimationLoop(null)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown)
      renderer.domElement.removeEventListener('pointermove', handlePointerMove)
      renderer.domElement.removeEventListener('pointerup', handlePointerUp)
      renderer.domElement.removeEventListener('pointercancel', handlePointerUp)
      renderer.domElement.removeEventListener('dblclick', resetView)
      renderer.domElement.removeEventListener('wheel', handleWheel)

      group.traverse(disposeObject)
      renderer.dispose()

      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [accent, label, reducedMotion, secondary, variant])

  const focusLabel = activeFocus === null ? 'stack' : techNodes[activeFocus]?.label

  return (
    <div
      ref={mountRef}
      className={`interactive-object ${variant === 'tech-stack' ? 'interactive-object--tech' : ''} ${className ?? ''}`}
      role="img"
      aria-label={label}
      data-cursor="invert"
      data-cursor-label={variant === 'tech-stack' ? `focus ${focusLabel}` : 'drag / zoom'}
      data-lenis-prevent
    >
      {variant === 'tech-stack' && (
        <div className="interactive-object__controls" aria-label="Technology stack object controls">
          <div className="interactive-object__focus-row">
            {techNodes.map((node, index) => (
              <button
                key={node.label}
                className={activeFocus === index ? 'is-active' : ''}
                type="button"
                onClick={() => {
                  setActiveFocus(index)
                  controlsRef.current?.focus(index)
                }}
              >
                {node.label}
              </button>
            ))}
          </div>
          <div className="interactive-object__zoom-row">
            <button type="button" onClick={() => controlsRef.current?.zoomOut()} aria-label="Zoom out">
              -
            </button>
            <button type="button" onClick={() => controlsRef.current?.reset()}>
              Reset
            </button>
            <button type="button" onClick={() => controlsRef.current?.zoomIn()} aria-label="Zoom in">
              +
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
