import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLang } from '../../i18n/LangContext'
import type { UiKey } from '../../i18n/ui'

const BULLES: UiKey[] = ['pingu.b1', 'pingu.b2', 'pingu.b3', 'pingu.b4']

/*
 * Le bouton de Pingu (défi KPS), juste à côté de la roue : c'est lui qui fait gagner les jetons.
 * id="pingu-icon" : le widget du jeu (pingu-game.js) écoute ce bouton et ouvre le jeu
 * par-dessus la page, sans changer d'URL.
 */
export function PenguinLauncher({ highlight = false }: { highlight?: boolean }) {
  const { t } = useLang()
  const reducedMotion = useReducedMotion()
  const [i, setI] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setI((n) => (n + 1) % BULLES.length), 4500)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="relative flex items-center gap-2">
      <motion.button
        id="pingu-icon"
        type="button"
        aria-label={t('pingu.aria')}
        className={`relative flex items-center gap-2 rounded-full border bg-ivoire py-1 pe-4 ps-1 text-sm font-bold text-nuit shadow-[0_10px_30px_-10px_rgba(212,168,75,0.9)] ${
          highlight ? 'border-laiton ring-4 ring-laiton/40' : 'border-laiton/60'
        }`}
        animate={reducedMotion ? undefined : { y: [0, -5, 0, 0, -9, 0], rotate: [0, -3, 3, 0, 0, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        {!reducedMotion && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full border-2 border-laiton"
            animate={{ scale: [1, 1.25], opacity: [0.8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
        <img src={`${import.meta.env.BASE_URL}pingu-kps.png`} alt="" className="h-8 w-8 rounded-full bg-nuit object-contain p-0.5" draggable={false} />
        {t('pingu.cta')}
      </motion.button>

      <AnimatePresence mode="wait">
        <motion.span
          key={BULLES[i]}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="pointer-events-none absolute -top-8 start-0 hidden whitespace-nowrap rounded-2xl rounded-es-sm border border-ivoire/15 bg-nuit px-3 py-1 text-xs text-ivoire/85 lg:inline"
          aria-hidden
        >
          {t(BULLES[i])}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
