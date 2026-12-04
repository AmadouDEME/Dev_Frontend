import { motion } from 'framer-motion'
import { siteConfig } from '../../config/site'

type HeroTitleProps = {
  ready: boolean
  reducedMotion?: boolean
}

const lineVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.16,
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export function HeroTitle({ ready, reducedMotion = false }: HeroTitleProps) {
  return (
    <div className="pointer-events-none relative z-20 mx-auto max-w-4xl px-2 text-center sm:px-4">
      <motion.h1
        className="font-display text-[clamp(1.5rem,4.6vw,3.9rem)] font-semibold leading-[1.08] tracking-[0.04em] text-ice text-balance drop-shadow-[0_4px_24px_rgba(5,9,20,0.85)]"
        initial={reducedMotion ? false : 'hidden'}
        animate={ready ? 'visible' : 'hidden'}
      >
        <motion.span className="block" custom={0} variants={lineVariants}>
          {siteConfig.hero.titleLine1}
        </motion.span>
        <motion.span className="mt-1.5 block text-cyan sm:mt-2" custom={1} variants={lineVariants}>
          {siteConfig.hero.titleLine2}
        </motion.span>
      </motion.h1>
    </div>
  )
}
