import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/landing/Header'
import { HeroContent } from '../components/landing/HeroContent'
import { LoadingExperience } from '../components/landing/LoadingExperience'
import { PortalScene } from '../components/scene/PortalScene'
import { siteConfig } from '../config/site'
import { useDevicePerformance } from '../hooks/useDevicePerformance'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function LandingPage() {
  const navigate = useNavigate()
  const tier = useDevicePerformance()
  const reducedMotion = usePrefersReducedMotion()
  const mouse = useMouseParallax(reducedMotion ? 0 : 1)

  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [sceneReady, setSceneReady] = useState(false)
  const [contentReady, setContentReady] = useState(false)
  const [illumination, setIllumination] = useState(reducedMotion ? 1 : 0)
  const [activating, setActivating] = useState(false)
  const [transitionOut, setTransitionOut] = useState(false)
  const enterTimersRef = useRef<number[]>([])

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      setLoading(false)
      setContentReady(true)
      setIllumination(1)
      return
    }

    if (!loading) return

    let finishTimer = 0
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        const next = Math.min(prev + (sceneReady ? 9 : 2.5), sceneReady ? 100 : 88)
        if (next >= 100) {
          window.clearInterval(interval)
          finishTimer = window.setTimeout(() => {
            setLoading(false)
            setContentReady(true)
          }, 260)
        }
        return next
      })
    }, 55)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(finishTimer)
    }
  }, [loading, reducedMotion, sceneReady])

  useEffect(() => {
    if (loading || reducedMotion) return
    let raf = 0
    const start = performance.now()
    const animate = (now: number) => {
      const t = Math.min((now - start) / 2100, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setIllumination(eased)
      if (t < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [loading, reducedMotion])

  useEffect(() => {
    const timers = enterTimersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const handleSceneReady = useCallback(() => {
    setSceneReady(true)
  }, [])

  const handleEnter = useCallback(() => {
    if (activating) return
    setActivating(true)

    const t1 = window.setTimeout(() => setTransitionOut(true), reducedMotion ? 180 : 850)
    const t2 = window.setTimeout(
      () => navigate(siteConfig.routes.museum),
      reducedMotion ? 480 : 1750,
    )
    enterTimersRef.current.push(t1, t2)
  }, [activating, navigate, reducedMotion])

  return (
    <main className="relative h-[100dvh] min-h-[100svh] w-full overflow-hidden bg-void text-ice">
      <LoadingExperience progress={progress} visible={loading} />

      <Header />

      <div className="absolute inset-0 z-0" aria-hidden={!contentReady}>
        <PortalScene
          activating={activating}
          tier={tier}
          mouse={mouse}
          illumination={illumination}
          reducedMotion={reducedMotion}
          onReady={handleSceneReady}
        />
      </div>

      {/* Brume atmosphérique */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] haze-layer"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 48%, rgba(54,217,232,0.07), transparent 62%)',
          opacity: illumination,
        }}
      />

      <HeroContent
        ready={contentReady && !loading}
        activating={activating}
        onEnter={handleEnter}
        reducedMotion={reducedMotion}
      />

      <AnimatePresence>
        {transitionOut && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[90]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(234,244,255,0.95) 0%, rgba(54,217,232,0.75) 28%, rgba(5,9,20,1) 72%)',
            }}
            aria-hidden
          />
        )}
      </AnimatePresence>
    </main>
  )
}

export default LandingPage
