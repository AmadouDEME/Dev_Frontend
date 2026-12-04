import { PortalScene } from './PortalScene'
import type { PerformanceTier } from '../../hooks/useDevicePerformance'

type HeroSceneProps = {
  activating: boolean
  tier: PerformanceTier
  mouse: { x: number; y: number }
  reducedMotion: boolean
  onReady: () => void
  illumination?: number
}

/** Scène héro — enveloppe de PortalScene (brief: HeroScene) */
export function HeroScene({
  activating,
  tier,
  mouse,
  reducedMotion,
  onReady,
  illumination = 1,
}: HeroSceneProps) {
  return (
    <div className="absolute inset-0 -z-0">
      <PortalScene
        activating={activating}
        tier={tier}
        mouse={mouse}
        illumination={illumination}
        reducedMotion={reducedMotion}
        onReady={onReady}
      />
    </div>
  )
}
