import { MeshReflectorMaterial } from '@react-three/drei'
import type { PerformanceTier } from '../../hooks/useDevicePerformance'

type MuseumArchitectureProps = {
  tier?: PerformanceTier
  illumination?: number
}

export function MuseumArchitecture({
  tier = 'medium',
  illumination = 1,
}: MuseumArchitectureProps) {
  const simplified = tier === 'low'

  const pillarMaterial = {
    color: '#0c1628',
    metalness: 0.9,
    roughness: 0.28,
  }

  return (
    <group position={[0, -0.05, 0]}>
      {/* Pilastres monumentaux principaux */}
      <mesh position={[-2.48, 0.05, -0.06]}>
        <boxGeometry args={[0.32, 4.1, 0.52]} />
        <meshStandardMaterial {...pillarMaterial} />
      </mesh>
      <mesh position={[2.48, 0.05, -0.06]}>
        <boxGeometry args={[0.32, 4.1, 0.52]} />
        <meshStandardMaterial {...pillarMaterial} />
      </mesh>

      {/* Liserés lumineux verticaux encastrés dans les pilastres */}
      <mesh position={[-2.31, 0.05, 0.19]}>
        <boxGeometry args={[0.018, 3.65, 0.02]} />
        <meshStandardMaterial
          color="#36D9E8"
          emissive="#36D9E8"
          emissiveIntensity={1.3 * illumination}
          transparent
          opacity={0.75 * illumination}
        />
      </mesh>
      <mesh position={[2.31, 0.05, 0.19]}>
        <boxGeometry args={[0.018, 3.65, 0.02]} />
        <meshStandardMaterial
          color="#36D9E8"
          emissive="#36D9E8"
          emissiveIntensity={1.3 * illumination}
          transparent
          opacity={0.75 * illumination}
        />
      </mesh>

      {/* Colonnes monumentales secondaires */}
      {!simplified && (
        <>
          <mesh position={[-3.22, -0.25, -0.42]}>
            <boxGeometry args={[0.24, 3.2, 0.44]} />
            <meshStandardMaterial color="#09111f" metalness={0.85} roughness={0.38} />
          </mesh>
          <mesh position={[3.22, -0.25, -0.42]}>
            <boxGeometry args={[0.24, 3.2, 0.44]} />
            <meshStandardMaterial color="#09111f" metalness={0.85} roughness={0.38} />
          </mesh>
        </>
      )}

      {/* Linteau monumental supérieur */}
      <mesh position={[0, 2.15, -0.08]}>
        <boxGeometry args={[5.5, 0.24, 0.68]} />
        <meshStandardMaterial color="#101d34" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Corniche lumineuse cyan */}
      <mesh position={[0, 2.02, 0.25]}>
        <boxGeometry args={[4.9, 0.02, 0.04]} />
        <meshStandardMaterial
          color="#36D9E8"
          emissive="#36D9E8"
          emissiveIntensity={1.5 * illumination}
          transparent
          opacity={0.85 * illumination}
        />
      </mesh>

      {/* Stylobate / marches monumentales */}
      <mesh position={[0, -1.96, 0.35]}>
        <boxGeometry args={[5.8, 0.14, 1.8]} />
        <meshStandardMaterial color="#0a1322" metalness={0.75} roughness={0.42} />
      </mesh>
      <mesh position={[0, -2.1, 0.65]}>
        <boxGeometry args={[6.6, 0.12, 2.2]} />
        <meshStandardMaterial color="#070e1a" metalness={0.7} roughness={0.48} />
      </mesh>

      {/* Sol du musée avec reflets lumineux dynamiques */}
      <mesh position={[0, -2.18, 2.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 12]} />
        {simplified ? (
          <meshStandardMaterial
            color="#050914"
            metalness={0.92}
            roughness={0.22}
          />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 70]}
            resolution={tier === 'high' ? 512 : 256}
            mixBlur={0.92}
            mixStrength={1.65 * Math.max(illumination, 0.25)}
            roughness={0.34}
            depthScale={0.75}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#050914"
            metalness={0.62}
            mirror={0.48}
          />
        )}
      </mesh>

      {/* Halo de reflet au sol devant le portail */}
      <mesh position={[0, -2.16, 1.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 48]} />
        <meshBasicMaterial
          color="#36D9E8"
          transparent
          opacity={0.11 * illumination}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, -2.155, 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.15, 1.75, 48]} />
        <meshBasicMaterial
          color="#2358A8"
          transparent
          opacity={0.16 * illumination}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
