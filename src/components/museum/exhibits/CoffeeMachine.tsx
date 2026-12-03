import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { pickRandomFragment } from '../../../data/museum'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export function CoffeeMachine() {
  const reducedMotion = usePrefersReducedMotion()
  const [brewing, setBrewing] = useState(false)
  const [steam, setSteam] = useState(false)
  const [fragment, setFragment] = useState<ReturnType<typeof pickRandomFragment> | null>(null)

  const brew = () => {
    if (brewing) return
    setBrewing(true)
    setSteam(true)
    setFragment(null)

    window.setTimeout(() => {
      setFragment(pickRandomFragment())
      setBrewing(false)
    }, reducedMotion ? 200 : 1200)

    window.setTimeout(() => setSteam(false), reducedMotion ? 400 : 2200)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative mx-auto flex h-56 w-44 flex-col items-center justify-end">
        {/* Réservoir */}
        <div className="absolute top-2 h-16 w-28 rounded-t-md border border-ice/20 bg-gradient-to-b from-night to-[#0a1424]">
          <div className="mx-auto mt-3 h-6 w-16 rounded-sm bg-cyan/10" />
        </div>
        {/* Corps */}
        <div className="relative z-10 h-28 w-36 rounded-md border border-ice/15 bg-[#0c1628] shadow-cyan-soft">
          <div className="absolute inset-x-4 top-4 h-2 rounded-full bg-ice/10" />
          <div className="absolute inset-x-6 top-10 flex justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan/70" />
            <span className={`h-2 w-2 rounded-full ${brewing ? 'bg-cyan animate-pulse' : 'bg-ice/20'}`} />
          </div>
          {/* Bec */}
          <div className="absolute bottom-3 left-1/2 h-6 w-3 -translate-x-1/2 rounded-b-sm bg-ice/25" />
        </div>
        {/* Tasse */}
        <div className="relative z-0 -mt-1 h-10 w-14 rounded-b-md border border-ice/20 bg-night">
          <div className="absolute -right-3 top-2 h-5 w-3 rounded-r-full border border-ice/20" />
          {steam && (
            <div className="pointer-events-none absolute -top-10 left-1/2 flex -translate-x-1/2 gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-8 w-1 rounded-full bg-ice/30"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: [0, 0.7, 0], y: -18 }}
                  transition={{ duration: 1.4, delay: i * 0.15, repeat: reducedMotion ? 0 : 1 }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={brew}
          disabled={brewing}
          className="border border-cyan/40 bg-night/50 px-6 py-3 text-[0.68rem] tracking-[0.28em] text-ice shadow-cyan-halo transition hover:border-cyan/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan disabled:cursor-wait disabled:opacity-70"
        >
          {brewing ? 'INFUSION…' : 'INFUSER UNE IDÉE'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {fragment && (
          <motion.div
            key={fragment.year + fragment.title}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-8 border-t border-ice/10 pt-6 text-center"
          >
            <p className="font-mono text-[0.65rem] tracking-[0.3em] text-cyan">{fragment.year}</p>
            <h3 className="mt-2 font-display text-lg tracking-[0.08em] text-ice">{fragment.title}</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">{fragment.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
