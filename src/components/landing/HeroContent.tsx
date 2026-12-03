import { EnterMuseumButton } from './EnterMuseumButton'
import { HeroTitle } from './HeroTitle'
import { ProjectSignature } from './ProjectSignature'
import { Timeline } from './Timeline'

type HeroContentProps = {
  ready: boolean
  activating: boolean
  onEnter: () => void
  reducedMotion?: boolean
}

export function HeroContent({
  ready,
  activating,
  onEnter,
  reducedMotion = false,
}: HeroContentProps) {
  return (
    <div className="relative z-20 flex h-full flex-col justify-between px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-20">
      {/* Zone centrale alignée sur le cœur du portail */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <HeroTitle ready={ready} reducedMotion={reducedMotion} />
        <EnterMuseumButton
          ready={ready}
          activating={activating}
          onEnter={onEnter}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Pied de scène : frise chronologique et signature */}
      <div className="shrink-0 flex flex-col items-center gap-3 sm:gap-4">
        <Timeline ready={ready} reducedMotion={reducedMotion} />
        <ProjectSignature ready={ready} reducedMotion={reducedMotion} />
      </div>
    </div>
  )
}
