import { AnimatePresence, motion } from 'framer-motion'
import type { EraId } from '../../data/museum'
import { getEraById, getExhibitForEra } from '../../data/museum'
import { CoffeeMachine } from './exhibits/CoffeeMachine'
import { SmartGlasses } from './exhibits/SmartGlasses'
import { TimeRoulette } from './exhibits/TimeRoulette'

type ExhibitStageProps = {
  eraId: EraId
  reducedMotion?: boolean
}

export function ExhibitStage({ eraId, reducedMotion = false }: ExhibitStageProps) {
  const era = getEraById(eraId)
  const exhibit = getExhibitForEra(eraId)

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={eraId}
        className="mx-auto w-full max-w-3xl"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-labelledby="exhibit-title"
      >
        <div className="text-center">
          <p className="font-mono text-[0.62rem] tracking-[0.32em] text-cyan">{era.range}</p>
          <h2
            id="exhibit-title"
            className="mt-3 font-display text-[clamp(1.4rem,3.5vw,2.2rem)] tracking-[0.08em] text-ice"
          >
            {exhibit.name}
          </h2>
          <p className="mt-2 text-sm tracking-wide text-muted">{exhibit.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted/90">
            {exhibit.description}
          </p>
        </div>

        <div className="mt-10">
          {exhibit.id === 'coffee' && <CoffeeMachine />}
          {exhibit.id === 'glasses' && <SmartGlasses />}
          {exhibit.id === 'roulette' && <TimeRoulette />}
        </div>

        <div className="mx-auto mt-12 max-w-2xl border-t border-ice/10 pt-8 text-center">
          <h3 className="font-display text-sm tracking-[0.2em] text-ice/90">{era.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{era.narrative}</p>
        </div>
      </motion.section>
    </AnimatePresence>
  )
}
