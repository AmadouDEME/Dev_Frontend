import { motion } from 'framer-motion'
import { siteConfig } from '../../config/site'

type ProjectSignatureProps = {
  ready: boolean
  reducedMotion?: boolean
}

export function ProjectSignature({ ready, reducedMotion = false }: ProjectSignatureProps) {
  return (
    <motion.footer
      className="relative z-20 text-center"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={ready ? { opacity: 1 } : { opacity: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    >
      <p className="max-w-xl text-[0.58rem] leading-relaxed tracking-[0.16em] text-muted/90 sm:text-[0.62rem] sm:tracking-[0.20em]">
        {siteConfig.team.signature}
      </p>
    </motion.footer>
  )
}
