import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { PerformanceTier } from '../../hooks/useDevicePerformance'

type FloatingParticlesProps = {
  count?: number
  tier: PerformanceTier
  activating?: boolean
}

export function FloatingParticles({ count, tier, activating = false }: FloatingParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const particleCount = count ?? (tier === 'high' ? 160 : tier === 'medium' ? 80 : 36)

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const spd = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 2.1 + Math.random() * 5.2
      const angle = Math.random() * Math.PI * 2
      pos[i3] = Math.cos(angle) * radius * (0.35 + Math.random())
      pos[i3 + 1] = (Math.random() - 0.5) * 5.2
      pos[i3 + 2] = Math.sin(angle) * radius * 0.5 - Math.random() * 2
      spd[i] = 0.08 + Math.random() * 0.22
    }

    return { positions: pos, speeds: spd }
  }, [particleCount])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const arr = pointsRef.current.geometry.attributes.position.array as Float32Array
    const t = state.clock.elapsedTime
    const boost = activating ? 2.6 : 1

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      arr[i3 + 1] += Math.sin(t * speeds[i] + i) * delta * 0.16 * boost
      arr[i3] += Math.cos(t * speeds[i] * 0.55 + i) * delta * 0.05 * boost
      if (arr[i3 + 1] > 3.1) arr[i3 + 1] = -3.1
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.rotation.y = t * 0.025 * boost
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={tier === 'low' ? 0.026 : 0.034}
        color="#36D9E8"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Alias demandé dans l'architecture du brief */
export { FloatingParticles as Particles }
