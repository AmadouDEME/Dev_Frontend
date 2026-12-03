import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type CityThroughPortalProps = {
  simplified?: boolean
  illumination?: number
  activating?: boolean
  mouse?: { x: number; y: number }
}

type TowerSpec = {
  x: number
  y: number
  z: number
  w: number
  h: number
  d: number
  accent: string
  spire?: number
  bands?: number
}

function FuturisticTower({
  tower,
  illumination,
}: {
  tower: TowerSpec
  illumination: number
}) {
  const bandOffsets = useMemo(() => {
    const count = tower.bands ?? 2
    return Array.from({ length: count }, (_, i) => {
      const ratio = (i + 1) / (count + 1)
      return -tower.h * 0.42 + ratio * tower.h * 0.84
    })
  }, [tower.bands, tower.h])

  return (
    <group position={[tower.x, tower.y, tower.z]}>
      <mesh>
        <boxGeometry args={[tower.w, tower.h, tower.d]} />
        <meshStandardMaterial color="#071122" metalness={0.55} roughness={0.5} />
      </mesh>

      {/* Tranche lumineuse verticale */}
      <mesh position={[0, 0, tower.d / 2 + 0.008]}>
        <planeGeometry args={[tower.w * 0.14, tower.h * 0.88]} />
        <meshBasicMaterial
          color={tower.accent}
          transparent
          opacity={0.42 * illumination}
        />
      </mesh>

      {/* Bandes horizontales */}
      {bandOffsets.map((offsetY, idx) => (
        <mesh key={idx} position={[0, offsetY, tower.d / 2 + 0.01]}>
          <planeGeometry args={[tower.w * 0.78, 0.025]} />
          <meshBasicMaterial
            color={tower.accent}
            transparent
            opacity={0.55 * illumination}
          />
        </mesh>
      ))}

      {/* Flèche architecturale */}
      {tower.spire && (
        <mesh position={[0, tower.h / 2 + tower.spire / 2, 0]}>
          <cylinderGeometry args={[0.006, 0.022, tower.spire, 6]} />
          <meshBasicMaterial
            color="#36D9E8"
            transparent
            opacity={0.65 * illumination}
          />
        </mesh>
      )}
    </group>
  )
}

export function CityThroughPortal({
  simplified = false,
  illumination = 1,
  activating = false,
  mouse = { x: 0, y: 0 },
}: CityThroughPortalProps) {
  const cityGroup = useRef<THREE.Group>(null)

  const towers = useMemo<TowerSpec[]>(() => {
    const all: TowerSpec[] = [
      { x: -1.05, y: -0.58, z: -2.15, w: 0.34, h: 1.45, d: 0.34, accent: '#2358A8', bands: 3 },
      { x: -0.62, y: -0.35, z: -2.45, w: 0.38, h: 1.95, d: 0.38, accent: '#36D9E8', spire: 0.36, bands: 4 },
      { x: -0.18, y: -0.52, z: -2.05, w: 0.3, h: 1.55, d: 0.3, accent: '#2358A8', bands: 2 },
      { x: 0.24, y: -0.22, z: -2.65, w: 0.44, h: 2.35, d: 0.44, accent: '#36D9E8', spire: 0.48, bands: 5 },
      { x: 0.72, y: -0.42, z: -2.25, w: 0.36, h: 1.8, d: 0.36, accent: '#2358A8', spire: 0.26, bands: 3 },
      { x: 1.12, y: -0.62, z: -1.95, w: 0.32, h: 1.32, d: 0.32, accent: '#36D9E8', bands: 2 },
      { x: -0.4, y: -0.68, z: -1.75, w: 0.26, h: 1.1, d: 0.26, accent: '#36D9E8', bands: 2 },
      { x: 0.52, y: -0.72, z: -1.7, w: 0.28, h: 1.05, d: 0.28, accent: '#2358A8', bands: 2 },
    ]
    return simplified ? all.slice(0, 5) : all
  }, [simplified])

  useFrame((_, delta) => {
    if (!cityGroup.current) return
    // Parallaxe profonde : donne l'illusion de regarder à travers le portail
    const targetX = -mouse.x * 0.28
    const targetY = mouse.y * 0.14
    cityGroup.current.position.x = THREE.MathUtils.lerp(
      cityGroup.current.position.x,
      targetX,
      0.05,
    )
    cityGroup.current.position.y = THREE.MathUtils.lerp(
      cityGroup.current.position.y,
      0.06 + targetY,
      0.05,
    )
    if (activating) {
      cityGroup.current.position.z = THREE.MathUtils.lerp(
        cityGroup.current.position.z,
        1.1,
        delta * 1.4,
      )
    }
  })

  return (
    <group>
      {/* Paroi architecturale sombre masquant la ville hors de l'ouverture circulaire */}
      <mesh position={[0, 0, -0.22]}>
        <ringGeometry args={[1.36, 12, 64]} />
        <meshBasicMaterial color="#050914" />
      </mesh>

      <group ref={cityGroup} position={[0, 0.06, 0]}>
        {/* Ciel nocturne profond derrière le portail */}
        <mesh position={[0, 0.15, -3.55]}>
          <circleGeometry args={[2.6, 48]} />
          <meshBasicMaterial color="#071226" />
        </mesh>

        {/* Lueur d'horizon futuriste */}
        <mesh position={[0, -0.48, -3.2]}>
          <circleGeometry args={[1.65, 40]} />
          <meshBasicMaterial
            color="#2358A8"
            transparent
            opacity={0.42 * illumination}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.58, -3.05]}>
          <circleGeometry args={[1.05, 36]} />
          <meshBasicMaterial
            color="#36D9E8"
            transparent
            opacity={0.26 * illumination}
            side={THREE.DoubleSide}
          />
        </mesh>

        {towers.map((tower) => (
          <FuturisticTower
            key={`${tower.x}-${tower.z}`}
            tower={tower}
            illumination={illumination}
          />
        ))}

        {/* Pont / avenue lumineuse fuyant vers la ville */}
        <mesh position={[0, -1.16, -2.05]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.8, 2.4]} />
          <meshBasicMaterial color="#050914" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, -1.14, -1.9]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.06, 2.1]} />
          <meshBasicMaterial
            color="#36D9E8"
            transparent
            opacity={0.38 * illumination}
          />
        </mesh>
      </group>
    </group>
  )
}
