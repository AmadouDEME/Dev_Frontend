import { motion } from 'framer-motion'
import type { EraId, MuseumEra } from '../../data/museum'

type EraRailProps = {
  eras: MuseumEra[]
  activeId: EraId
  onSelect: (id: EraId) => void
  reducedMotion?: boolean
}

export function EraRail({ eras, activeId, onSelect, reducedMotion = false }: EraRailProps) {
  return (
    <nav aria-label="Frise des époques du musée" className="w-full">
      <div className="relative mx-auto max-w-4xl px-2">
        <div className="absolute left-6 right-6 top-[1.15rem] h-px bg-ice/10 sm:left-10 sm:right-10" />
        <div className="absolute left-6 top-[1.15rem] h-px w-1/2 bg-gradient-to-r from-portal/40 via-cyan to-transparent sm:left-10" />

        <ul className="relative grid grid-cols-3 gap-2 sm:gap-4">
          {eras.map((era, index) => {
            const active = era.id === activeId
            return (
              <li key={era.id} className="flex flex-col items-center text-center">
                <motion.button
                  type="button"
                  onClick={() => onSelect(era.id)}
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan ${
                    active
                      ? 'border-cyan bg-cyan/20 text-cyan shadow-cyan-soft'
                      : 'border-ice/20 bg-night/60 text-muted hover:border-cyan/40 hover:text-ice'
                  }`}
                  whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  aria-current={active ? 'true' : undefined}
                  aria-label={`${era.title}, ${era.range}`}
                >
                  <span className="font-mono text-[0.65rem]">{index + 1}</span>
                </motion.button>
                <span
                  className={`mt-3 font-mono text-[0.58rem] tracking-[0.18em] sm:text-[0.62rem] ${
                    active ? 'text-cyan' : 'text-muted'
                  }`}
                >
                  {era.range}
                </span>
                <span
                  className={`mt-1 hidden font-display text-[0.7rem] tracking-[0.12em] sm:block ${
                    active ? 'text-ice' : 'text-muted/80'
                  }`}
                >
                  {era.title}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
