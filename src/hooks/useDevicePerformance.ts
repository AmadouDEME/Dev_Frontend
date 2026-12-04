import { useEffect, useState } from 'react'

export type PerformanceTier = 'high' | 'medium' | 'low'

function detectTier(): PerformanceTier {
  if (typeof window === 'undefined') return 'medium'

  const cores = navigator.hardwareConcurrency ?? 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || (isMobile && cores <= 4) || memory <= 2) return 'low'
  if (isMobile || cores <= 4 || memory <= 4) return 'medium'
  return 'high'
}

export function useDevicePerformance() {
  const [tier, setTier] = useState<PerformanceTier>('medium')

  useEffect(() => {
    setTier(detectTier())
  }, [])

  return tier
}
