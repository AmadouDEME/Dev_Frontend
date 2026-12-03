import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Header } from '../components/landing/Header'
import { EraRail } from '../components/museum/EraRail'
import { ExhibitStage } from '../components/museum/ExhibitStage'
import { MuseumAtmosphere } from '../components/museum/MuseumAtmosphere'
import { siteConfig } from '../config/site'
import type { EraId } from '../data/museum'
import { museumEras } from '../data/museum'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function MuseumPage() {
  const reducedMotion = usePrefersReducedMotion()
  const [arrived, setArrived] = useState(reducedMotion)
  const [introDone, setIntroDone] = useState(reducedMotion)
  const [activeEra, setActiveEra] = useState<EraId>('dawn')

  useEffect(() => {
    if (reducedMotion) {
      setArrived(true)
      setIntroDone(true)
      return
    }
    const t1 = window.setTimeout(() => setArrived(true), 120)
    const t2 = window.setTimeout(() => setIntroDone(true), 1600)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [reducedMotion])

  return (
    <main className="relative min-h-[100svh] overflow-x-hidden bg-void text-ice">
      <MuseumAtmosphere intensity={arrived ? 1 : 0.4} />
      <Header />

      <AnimatePresence>
        {!introDone && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            aria-hidden
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(234,244,255,0.55) 0%, rgba(54,217,232,0.25) 30%, #050914 70%)',
              }}
              animate={{ opacity: [1, 0.35, 0] }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.p
              className="relative z-10 font-display text-sm tracking-[0.4em] text-ice"
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: [0, 1, 0], letterSpacing: '0.4em' }}
              transition={{ duration: 1.4 }}
            >
              ENTRÉE DU MUSÉE
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
        <motion.header
          className="mb-10 text-center sm:mb-14"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={arrived ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <p className="font-mono text-[0.62rem] tracking-[0.35em] text-cyan">
            {siteConfig.museum.period}
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.6rem,4.5vw,2.8rem)] font-semibold tracking-[0.08em]">
            Galerie des innovations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Parcourez trois ères. À chaque époque, une attraction révèle un fragment de
            l’histoire humaine — de la machine à café à la roulette temporelle.
          </p>
        </motion.header>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={introDone ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <EraRail
            eras={museumEras}
            activeId={activeEra}
            onSelect={setActiveEra}
            reducedMotion={reducedMotion}
          />
        </motion.div>

        <motion.div
          className="mt-12 flex-1 sm:mt-16"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.15, duration: 0.75 }}
        >
          <ExhibitStage eraId={activeEra} reducedMotion={reducedMotion} />
        </motion.div>

        <footer className="mt-16 flex flex-col items-center gap-4 text-center sm:mt-20">
          <Link
            to={siteConfig.routes.home}
            className="border border-ice/20 px-6 py-3 text-[0.68rem] tracking-[0.28em] text-ice/90 transition hover:border-cyan/50 hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
          >
            RETOUR AU PORTAIL
          </Link>
          <p className="text-[0.55rem] tracking-[0.28em] text-muted/70">
            {siteConfig.team.name} — {siteConfig.team.event}
          </p>
        </footer>
      </div>
    </main>
  )
}

export default MuseumPage
