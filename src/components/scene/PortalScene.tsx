import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useState } from 'react'
import type { PerformanceTier } from '../../hooks/useDevicePerformance'
import { FloatingParticles } from './FloatingParticles'
import { PortalFallback } from './PortalFallback'
import { TimePortal } from './TimePortal'

type PortalSceneProps = {
  activating: boolean
  tier: PerformanceTier
  mouse: { x: number; y: number }
  illumination: number
  reducedMotion?: boolean
  onReady?: () => void
}

function SceneContent({
  activating,
  tier,
  mouse,
  illumination,
  onReady,
}: Omit<PortalSceneProps, 'reducedMotion'>) {
  useEffect(() => {
    const id = window.setTimeout(() => onReady?.(), 120)
    return () => window.clearTimeout(id)
  }, [onReady])

  return (
    <>
      <color attach="background" args={['#050914']} />
      <fog attach="fog" args={['#050914', 6, 16]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[4, 6, 3]} intensity={0.45} color="#EAF4FF" />
      <TimePortal
        activating={activating}
        tier={tier}
        mouse={mouse}
        illumination={illumination}
      />
      {tier !== 'low' && <FloatingParticles tier={tier} activating={activating} />}
    </>
  )
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function PortalScene({
  activating,
  tier,
  mouse,
  illumination,
  reducedMotion = false,
  onReady,
}: PortalSceneProps) {
  const [webgl, setWebgl] = useState(true)

  useEffect(() => {
    const supported = detectWebGL()
    setWebgl(supported)
    if (!supported || reducedMotion) {
      onReady?.()
    }
  }, [onReady, reducedMotion])

  if (!webgl || reducedMotion) {
    return (
      <PortalFallback activating={activating} illumination={illumination} />
    )
  }

  const dpr: [number, number] = tier === 'high' ? [1, 1.75] : tier === 'medium' ? [1, 1.35] : [1, 1]

  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.12, 5.6], fov: 42, near: 0.1, far: 40 }}
        gl={{
          antialias: tier !== 'low',
          alpha: false,
          powerPreference: tier === 'low' ? 'low-power' : 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor('#050914')
        }}
      >
        <Suspense fallback={null}>
          <SceneContent
            activating={activating}
            tier={tier}
            mouse={mouse}
            illumination={illumination}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,9,20,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void via-void/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void/80 to-transparent" />
    </div>
  )
}
