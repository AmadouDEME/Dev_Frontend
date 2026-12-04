import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '../../config/site'

type EnterMuseumButtonProps = {
  ready: boolean
  activating: boolean
  onEnter: () => void
  reducedMotion?: boolean
}

export function EnterMuseumButton({
  ready,
  activating,
  onEnter,
  reducedMotion = false,
}: EnterMuseumButtonProps) {
  return (
    <motion.div
      className="relative z-20 mt-6 flex justify-center sm:mt-8"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        onClick={onEnter}
        disabled={activating}
        whileHover={reducedMotion || activating ? undefined : { scale: 1.035 }}
        whileTap={reducedMotion || activating ? undefined : { scale: 0.98 }}
        className="group relative overflow-hidden rounded-sm border border-cyan/40 bg-night/50 px-8 py-3.5 text-[0.72rem] font-medium tracking-[0.32em] text-ice shadow-cyan-halo backdrop-blur-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan disabled:cursor-wait sm:px-10 sm:text-xs"
        aria-label={siteConfig.hero.cta}
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(120% 120% at 50% 120%, rgba(54,217,232,0.35), transparent 55%)',
          }}
        />
        <span className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-ice/20 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
        <span className="relative z-10 inline-flex items-center gap-3">
          {activating ? 'OUVERTURE…' : siteConfig.hero.cta}
          <ArrowRight
            className={`h-4 w-4 text-cyan transition-transform duration-500 ${
              activating ? 'translate-x-1' : 'group-hover:translate-x-1'
            }`}
            aria-hidden
          />
        </span>
      </motion.button>
    </motion.div>
  )
}

/** Alias demandé dans le brief */
export { EnterMuseumButton as EnterMuseum }
