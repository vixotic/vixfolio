import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

type InteractiveObjectProps = {
  variant: 'orbital' | 'stack'
  label: string
  className?: string
  accent?: string
  secondary?: string
}

function addOrbitalObject(group: THREE.Group, accent: string, secondary: string) {
  const core = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.05, 0.28, 160, 22),
    new THREE.MeshPhysicalMaterial({
      color: accent,
      metalness: 0.34,
      roughness: 0.22,
      transmission: 0.12,
      transparent: true,
      opacity: 0.9,
    }),
  )

  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.92, 1)),
    new THREE.LineBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.72,
    }),
  )

  const points = new Float32Array(160 * 3)

  for (let index = 0; index < 160; index += 1) {
    const radius = 2.35 + Math.sin(index) * 0.28
    const theta = index * 0.72
    const phi = Math.acos(2 * ((index % 80) / 80) - 1)

    points[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
    points[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    points[index * 3 + 2] = radius * Math.cos(phi)
  }

  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(points, 3))

  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: '#f5f1e8',
      size: 0.025,
      transparent: true,
      opacity: 0.44,
    }),
  )

  group.add(core, shell, particles)
}

function addStackObject(group: THREE.Group, accent: string, secondary: string) {
  const material = new THREE.MeshPhysicalMaterial({
    color: accent,
    metalness: 0.42,
    roughness: 0.3,
    transparent: true,
    opacity: 0.92,
  })

  const ringMaterial = new THREE.LineBasicMaterial({
    color: secondary,
    transparent: true,
    opacity: 0.78,
  })

  const shapes = [
    new THREE.Mesh(new THREE.OctahedronGeometry(1.18, 0), material),
    new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.035, 12, 128), material),
    new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.35, 2.35, 2.35)), ringMaterial),
  ]

  shapes[0].rotation.set(0.5, 0.4, 0.2)
  shapes[1].rotation.set(1.28, 0.18, 0.7)
  shapes[2].rotation.set(0.22, 0.54, 0.1)

  group.add(...shapes)
}

export function InteractiveObject({
  variant,
  label,
  className,
  accent = '#60f2d5',
  secondary = '#ff8f62',
}: InteractiveObjectProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const { reducedMotion } = useMotionPreferences()

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0.8, 0.35, 5.2)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    })
    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.domElement.dataset.threeObject = variant
    renderer.domElement.setAttribute('aria-label', label)

    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    if (variant === 'orbital') {
      addOrbitalObject(group, accent, secondary)
    } else {
      addStackObject(group, accent, secondary)
    }

    scene.add(new THREE.AmbientLight(0xffffff, 1.6))

    const keyLight = new THREE.DirectionalLight(accent, 2.2)
    keyLight.position.set(3, 4, 4)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(secondary, 1.2)
    fillLight.position.set(-3, -1, 2)
    scene.add(fillLight)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enablePan = false
    controls.enableZoom = true
    controls.minDistance = 3.2
    controls.maxDistance = 8
    controls.zoomSpeed = 0.7
    controls.rotateSpeed = 0.64
    controls.autoRotate = !reducedMotion
    controls.autoRotateSpeed = variant === 'orbital' ? 0.85 : 0.55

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

    renderer.setAnimationLoop(() => {
      if (!reducedMotion) {
        group.rotation.y += variant === 'orbital' ? 0.0028 : 0.0018
        group.rotation.x += variant === 'orbital' ? 0.0009 : 0.0005
      }

      controls.update()
      renderer.render(scene, camera)
    })

    return () => {
      renderer.setAnimationLoop(null)
      resizeObserver.disconnect()
      controls.dispose()

      group.traverse((object) => {
        if ('geometry' in object && object.geometry instanceof THREE.BufferGeometry) {
          object.geometry.dispose()
        }

        if ('material' in object) {
          const material = object.material

          if (Array.isArray(material)) {
            material.forEach((entry) => entry.dispose())
          } else if (material instanceof THREE.Material) {
            material.dispose()
          }
        }
      })

      renderer.dispose()
      mount.replaceChildren()
    }
  }, [accent, label, reducedMotion, secondary, variant])

  return (
    <div
      ref={mountRef}
      className={`interactive-object ${className ?? ''}`}
      role="img"
      aria-label={label}
      data-cursor="invert"
      data-cursor-label="drag / zoom"
      data-lenis-prevent
    />
  )
}
