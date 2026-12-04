import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { pickFragmentNearYear } from '../../../data/museum'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

const YEARS = [2006, 2010, 2016, 2020, 2024, 2026, 2032, 2038, 2046]

export function TimeRoulette() {
  const reducedMotion = usePrefersReducedMotion()
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)

  const fragment = useMemo(
    () => (selectedYear == null ? null : pickFragmentNearYear(selectedYear)),
    [selectedYear],
  )

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    setSelectedYear(null)

    const index = Math.floor(Math.random() * YEARS.length)
    const year = YEARS[index]
    const extraTurns = reducedMotion ? 1 : 4 + Math.floor(Math.random() * 3)
    const segment = 360 / YEARS.length
    const target = extraTurns * 360 + (360 - index * segment)

    setRotation((prev) => prev + target)

    window.setTimeout(() => {
      setSelectedYear(year)
      setSpinning(false)
    }, reducedMotion ? 300 : 2800)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative mx-auto h-56 w-56">
        {/* Pointeur */}
        <div className="absolute left-1/2 top-0 z-20 h-0 w-0 -translate-x-1/2 border-l-[8px] border-r-[8px] border-t-[14px] border-l-transparent border-r-transparent border-t-cyan drop-shadow-[0_0_8px_rgba(54,217,232,0.7)]" />

        <motion.div
          className="absolute inset-3 rounded-full border border-cyan/40 bg-[conic-gradient(from_0deg,#0B1830_0deg,#2358A8_40deg,#0B1830_80deg,#36D9E8_120deg,#0B1830_160deg,#2358A8_200deg,#0B1830_240deg,#36D9E8_280deg,#0B1830_320deg,#2358A8_360deg)] shadow-cyan-soft"
          animate={{ rotate: rotation }}
          transition={{
            duration: reducedMotion ? 0.3 : 2.7,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <div className="absolute inset-[18%] rounded-full border border-ice/15 bg-void/90" />
          <div className="absolute inset-0">
            {YEARS.map((year, i) => {
              const angle = (i / YEARS.length) * 360
              return (
                <span
                  key={year}
                  className="absolute left-1/2 top-1/2 origin-left font-mono text-[0.55rem] tracking-wider text-ice/80"
                  style={{
                    transform: `rotate(${angle}deg) translate(68px) rotate(90deg)`,
                  }}
                >
                  {year}
                </span>
              )
            })}
          </div>
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_16px_rgba(54,217,232,0.8)]" />
        </motion.div>
      </div>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="border border-cyan/40 bg-night/50 px-6 py-3 text-[0.68rem] tracking-[0.28em] text-ice shadow-cyan-halo transition hover:border-cyan/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan disabled:cursor-wait disabled:opacity-70"
        >
          {spinning ? 'VOYAGE EN COURS…' : 'LANCER LA ROULETTE'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {fragment && selectedYear != null && (
          <motion.div
            key={selectedYear}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-8 border-t border-ice/10 pt-6 text-center"
          >
            <p className="font-mono text-[0.7rem] tracking-[0.35em] text-cyan">{selectedYear}</p>
            <h3 className="mt-2 font-display text-lg tracking-[0.08em] text-ice">{fragment.title}</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">{fragment.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
