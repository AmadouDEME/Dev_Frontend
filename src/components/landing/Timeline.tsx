import { motion } from 'framer-motion'
import { siteConfig } from '../../config/site'

type TimelineProps = {
  ready: boolean
  reducedMotion?: boolean
}

export function Timeline({ ready, reducedMotion = false }: TimelineProps) {
  const { start, present, end } = siteConfig.timeline

  return (
    <motion.div
      className="relative z-20 mx-auto w-full max-w-lg px-4 sm:max-w-xl sm:px-6"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={ready ? { opacity: 1 } : { opacity: 0 }}
      transition={{ delay: 1.0, duration: 0.8 }}
      aria-label={`Frise temporelle de ${start} à ${end}`}
    >
      <div className="relative flex items-center justify-between">
        <motion.div
          className="absolute left-4 right-4 top-[5px] h-px origin-left bg-ice/20"
          initial={reducedMotion ? false : { scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 1.1, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute left-4 top-[5px] h-px origin-left bg-gradient-to-r from-portal/50 via-cyan to-cyan/70"
          style={{ width: 'calc(50% - 1rem)' }}
          initial={reducedMotion ? false : { scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 1.25, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {[
          { year: start, accent: false },
          { year: present, accent: true },
          { year: end, accent: false },
        ].map((point, index) => (
          <motion.div
            key={point.year}
            className="relative z-10 flex flex-col items-center"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ delay: 1.35 + index * 0.1, duration: 0.65 }}
          >
            <span
              className={`mb-2 h-2.5 w-2.5 rounded-full ${
                point.accent
                  ? 'bg-cyan shadow-[0_0_16px_rgba(54,217,232,0.85)] ring-2 ring-cyan/40'
                  : 'bg-ice/60'
              }`}
            />
            <span
              className={`font-mono text-xs tracking-[0.2em] sm:text-sm ${
                point.accent ? 'font-bold text-cyan' : 'text-ice/85'
              }`}
            >
              {point.year}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
