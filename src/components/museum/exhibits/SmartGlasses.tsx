import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { innovationFragments } from '../../../data/museum'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export function SmartGlasses() {
  const reducedMotion = usePrefersReducedMotion()
  const [active, setActive] = useState(false)
  const overlays = innovationFragments.slice(2, 6)

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="relative mx-auto h-48 w-full max-w-sm">
        {/* Monture */}
        <div className="absolute left-1/2 top-1/2 flex w-[90%] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2">
          <div
            className={`relative h-24 w-[42%] rounded-[40%] border-2 transition-colors duration-500 ${
              active ? 'border-cyan/70 bg-cyan/5' : 'border-ice/25 bg-night/40'
            }`}
          >
            <AnimatePresence>
              {active && (
                <motion.div
                  className="absolute inset-3 overflow-hidden rounded-[36%]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 via-transparent to-portal/30" />
                  <div className="absolute left-2 top-2 font-mono text-[0.55rem] tracking-[0.2em] text-cyan">
                    AR ON
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 space-y-1">
                    {overlays.slice(0, 2).map((item) => (
                      <div
                        key={item.year}
                        className="truncate border-l border-cyan/50 pl-1.5 font-mono text-[0.5rem] text-ice/80"
                      >
                        {item.year} · {item.title}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className={`h-1 w-6 rounded-full ${active ? 'bg-cyan/60' : 'bg-ice/25'}`} />
          <div
            className={`relative h-24 w-[42%] rounded-[40%] border-2 transition-colors duration-500 ${
              active ? 'border-cyan/70 bg-cyan/5' : 'border-ice/25 bg-night/40'
            }`}
          >
            <AnimatePresence>
              {active && (
                <motion.div
                  className="absolute inset-3 overflow-hidden rounded-[36%]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-bl from-portal/25 via-transparent to-cyan/20" />
                  <div className="absolute right-2 top-2 font-mono text-[0.5rem] tracking-[0.18em] text-cyan/80">
                    HUD
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 space-y-1 text-right">
                    {overlays.slice(2, 4).map((item) => (
                      <div
                        key={item.year}
                        className="truncate border-r border-cyan/50 pr-1.5 font-mono text-[0.5rem] text-ice/80"
                      >
                        {item.title} · {item.year}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Branches */}
        <div className="absolute left-[2%] top-1/2 h-1 w-[12%] -translate-y-1/2 rounded-full bg-ice/20" />
        <div className="absolute right-[2%] top-1/2 h-1 w-[12%] -translate-y-1/2 rounded-full bg-ice/20" />
      </div>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          className={`border px-6 py-3 text-[0.68rem] tracking-[0.28em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan ${
            active
              ? 'border-cyan bg-cyan/15 text-cyan shadow-cyan-halo'
              : 'border-cyan/40 bg-night/50 text-ice shadow-cyan-halo hover:border-cyan/70'
          }`}
        >
          {active ? 'DÉSACTIVER LA VISION' : 'ACTIVER LA VISION'}
        </button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.ul
            className="mt-8 space-y-3 border-t border-ice/10 pt-6"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {overlays.map((item) => (
              <li key={item.year} className="flex gap-4 text-left">
                <span className="shrink-0 font-mono text-[0.65rem] tracking-[0.2em] text-cyan">
                  {item.year}
                </span>
                <div>
                  <p className="font-display text-sm tracking-[0.06em] text-ice">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
