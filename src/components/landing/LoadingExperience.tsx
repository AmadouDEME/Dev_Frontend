import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../../config/site'
import { MuseumLogo } from './MuseumLogo'

type LoadingExperienceProps = {
  progress: number
  visible: boolean
}

export function LoadingExperience({ progress, visible }: LoadingExperienceProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          aria-live="polite"
          aria-busy="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-8"
          >
            <MuseumLogo size="lg" />
            <div className="text-center">
              <p className="font-display text-sm tracking-[0.4em] text-ice">
                {siteConfig.museum.name}
              </p>
              <p className="mt-3 font-mono text-[0.65rem] tracking-[0.35em] text-muted">
                Ouverture du portail temporel
              </p>
            </div>
            <div className="h-px w-48 overflow-hidden bg-ice/10">
              <motion.div
                className="h-full bg-gradient-to-r from-portal/50 via-cyan to-portal/50"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut', duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
