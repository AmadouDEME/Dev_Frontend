import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { PerformanceTier } from '../../hooks/useDevicePerformance'
import { CityThroughPortal } from './CityThroughPortal'
import { MuseumArchitecture } from './MuseumArchitecture'

type TimePortalProps = {
  activating: boolean
  tier: PerformanceTier
  mouse: { x: number; y: number }
  illumination: number
}

function PortalRing({
  radius,
  tube,
  color,
  speed,
  opacity,
  emissiveIntensity = 1.5,
  arc = Math.PI * 2,
  tilt = [0, 0, 0],
  activating = false,
}: {
  radius: number
  tube: number
  color: string
  speed: number
  opacity: number
  emissiveIntensity?: number
  arc?: number
  tilt?: [number, number, number]
  activating?: boolean
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!ref.current) return
    const boost = activating ? 5.2 : 1
    ref.current.rotation.z += delta * speed * boost
  })

  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <torusGeometry args={[radius, tube, 14, 96, arc]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          metalness={0.82}
          roughness={0.2}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  )
}

function PortalDialMarkers({
  illumination,
  activating,
}: {
  illumination: number
  activating: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const markers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const r = 1.78
        return {
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          angle,
          major: i % 4 === 0,
        }
      }),
    [],
  )

  useFrame((_, delta) => {
    if (!group.current) return
    group.current.rotation.z -= delta * (activating ? 0.45 : 0.04)
  })

  return (
    <group ref={group} position={[0, 0, 0.04]}>
      {markers.map((m, idx) => (
        <mesh
          key={idx}
          position={[m.x, m.y, 0]}
          rotation={[0, 0, m.angle]}
        >
          <boxGeometry args={[m.major ? 0.14 : 0.07, m.major ? 0.025 : 0.014, 0.02]} />
          <meshBasicMaterial
            color={m.major ? '#36D9E8' : '#EAF4FF'}
            transparent
            opacity={(m.major ? 0.85 : 0.4) * illumination}
          />
        </mesh>
      ))}
    </group>
  )
}

export function TimePortal({ activating, tier, mouse, illumination }: TimePortalProps) {
  const root = useRef<THREE.Group>(null)
  const innerGlow = useRef<THREE.Mesh>(null)
  const outerHalo = useRef<THREE.Mesh>(null)
  const glow = useRef<THREE.PointLight>(null)
  const activationProgress = useRef(0)

  const { size } = useThree()
  const aspect = size.width / Math.max(size.height, 1)

  // Adaptation fluide du portail sur tablette et téléphone portrait
  const responsiveScale = aspect < 1.18 ? Math.max(0.58, aspect * 0.86) : 1

  useFrame((state, delta) => {
    if (!root.current) return
    const t = state.clock.elapsedTime
    const targetX = mouse.x * 0.28
    const targetY = -mouse.y * 0.18

    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetX * 0.35, 0.05)
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetY * 0.2, 0.05)
    root.current.position.y = 0.14 + Math.sin(t * 0.45) * 0.045

    if (activating) {
      activationProgress.current = Math.min(activationProgress.current + delta * 1.15, 1)
    } else {
      activationProgress.current = Math.max(activationProgress.current - delta * 2, 0)
    }

    if (innerGlow.current) {
      const mat = innerGlow.current.material as THREE.MeshBasicMaterial
      const pulse = 0.14 + Math.sin(t * 1.6) * 0.03
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        activating ? 0.65 : pulse * illumination,
        0.08,
      )
    }

    if (outerHalo.current) {
      const mat = outerHalo.current.material as THREE.MeshBasicMaterial
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        activating ? 0.5 : 0.18 * illumination,
        0.08,
      )
      const s = activating ? 1 + activationProgress.current * 0.35 : 1 + Math.sin(t * 1.2) * 0.025
      outerHalo.current.scale.setScalar(s)
    }

    if (glow.current) {
      glow.current.intensity = THREE.MathUtils.lerp(
        glow.current.intensity,
        activating ? 12 : (2.6 + Math.sin(t * 1.7) * 0.4) * illumination,
        delta * 3.5,
      )
    }

    if (activating) {
      root.current.position.z = THREE.MathUtils.lerp(root.current.position.z, 2.35, 0.04)
    } else {
      root.current.position.z = THREE.MathUtils.lerp(root.current.position.z, 0, 0.08)
    }
  })

  const detail = tier === 'low' ? 32 : 64
  const simplified = tier === 'low'

  return (
    <group ref={root} position={[0, 0.14, 0]} scale={responsiveScale}>
      <MuseumArchitecture tier={tier} illumination={illumination} />

      <CityThroughPortal
        simplified={simplified}
        illumination={illumination}
        activating={activating}
        mouse={mouse}
      />

      {/* Anneau structurel bleu nuit/bleu profond */}
      <PortalRing
        radius={1.64}
        tube={0.032}
        color="#2358A8"
        speed={-0.08}
        opacity={0.88 * illumination}
        emissiveIntensity={1.35 * illumination}
        activating={activating}
      />

      {/* Anneau lumineux cyan principal */}
      <PortalRing
        radius={1.45}
        tube={0.028}
        color="#36D9E8"
        speed={0.14}
        opacity={0.95 * illumination}
        emissiveIntensity={2.0 * illumination}
        activating={activating}
      />

      {/* Arcs d'énergie cyan rotatifs (rendent la rotation clairement visible) */}
      <PortalRing
        radius={1.54}
        tube={0.04}
        color="#36D9E8"
        speed={0.28}
        opacity={0.9 * illumination}
        emissiveIntensity={2.3 * illumination}
        arc={Math.PI * 0.68}
        activating={activating}
      />
      <PortalRing
        radius={1.54}
        tube={0.036}
        color="#EAF4FF"
        speed={0.28}
        opacity={0.55 * illumination}
        emissiveIntensity={1.6 * illumination}
        arc={Math.PI * 0.45}
        tilt={[0, 0, Math.PI]}
        activating={activating}
      />

      {/* Anneau extérieur fin blanc glacé */}
      {!simplified && (
        <>
          <PortalRing
            radius={1.9}
            tube={0.012}
            color="#EAF4FF"
            speed={-0.11}
            opacity={0.35 * illumination}
            emissiveIntensity={1.0 * illumination}
            arc={Math.PI * 1.15}
            activating={activating}
          />
          <PortalRing
            radius={1.98}
            tube={0.01}
            color="#36D9E8"
            speed={0.16}
            opacity={0.28 * illumination}
            emissiveIntensity={1.1 * illumination}
            tilt={[0.16, -0.12, 0]}
            activating={activating}
          />
          <PortalDialMarkers illumination={illumination} activating={activating} />
        </>
      )}

      {/* Voile d'énergie du portail (laisse voir la ville futuriste au travers) */}
      <mesh ref={innerGlow} position={[0, 0, 0.02]}>
        <ringGeometry args={[0.92, 1.38, detail]} />
        <meshBasicMaterial
          color="#36D9E8"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Halo périphérique subtil */}
      <mesh ref={outerHalo} position={[0, 0, -0.04]}>
        <ringGeometry args={[1.38, 1.88, detail]} />
        <meshBasicMaterial
          color="#2358A8"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        ref={glow}
        position={[0, 0, 1.1]}
        color="#36D9E8"
        intensity={2.6}
        distance={10}
      />
      <pointLight position={[0, -1.2, 1.2]} color="#2358A8" intensity={1.25 * illumination} distance={7} />
      <spotLight
        position={[0, 3.4, 2.4]}
        angle={0.58}
        penumbra={0.75}
        intensity={1.5 * illumination}
        color="#EAF4FF"
        distance={13}
      />
    </group>
  )
}
