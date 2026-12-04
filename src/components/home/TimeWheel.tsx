import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useCallback, useEffect, forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'

const START_YEAR = 2006
const END_YEAR = 2046
const TOTAL_YEARS = END_YEAR - START_YEAR + 1 // 41 années : 2006 à 2046
const YEARS = Array.from({ length: TOTAL_YEARS }, (_, i) => START_YEAR + i)
const STEP_DEG = 360 / TOTAL_YEARS
const SPIN_DURATION_MS = 3000

const CENTER = 230
const LABEL_R = 190
const TICK_OUTER_R = 165

export type StakeMultiplier = 1 | 2 | 3

type TimeWheelProps = {
  selectedYear: number
  onSelectYear: (year: number) => void
  onLandRandomYear: (year: number) => void
  stake: StakeMultiplier
  onChangeStake: (stake: StakeMultiplier) => void
  completedYears: number[]
  targetYear?: number // Année cible optionnelle (pour les tours multiples)
}

function normalizeAngle(deg: number) {
  return ((deg % 360) + 360) % 360
}

function shortestAngleDiff(from: number, to: number) {
  return ((to - from + 540) % 360) - 180
}

export interface TimeWheelRef {
  spinRandom: () => void
}

export const TimeWheel = forwardRef<TimeWheelRef, TimeWheelProps>(
  function TimeWheel(
    {
      selectedYear,
      onSelectYear,
      onLandRandomYear,
      stake,
      onChangeStake,
      completedYears,
      targetYear,
    }: TimeWheelProps,
    ref: React.Ref<TimeWheelRef>,
  ) {
  const svgRef = useRef<SVGSVGElement>(null)
  const rafRef = useRef<number | null>(null)
  const modalTimerRef = useRef<number | null>(null)
  const rotationRef = useRef(-((selectedYear - START_YEAR) * STEP_DEG))
  const dragState = useRef<{ active: boolean; lastAngle: number; accumRot: number }>({
    active: false,
    lastAngle: 0,
    accumRot: -((selectedYear - START_YEAR) * STEP_DEG),
  })

  const [isDragging, setIsDragging] = useState(false)
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(-((selectedYear - START_YEAR) * STEP_DEG))
  const [needleTilt, setNeedleTilt] = useState(0)

  const setSyncedRotation = useCallback((nextRot: number) => {
    rotationRef.current = nextRot
    setRotation(nextRot)
  }, [])

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      if (modalTimerRef.current !== null) window.clearTimeout(modalTimerRef.current)
    }
  }, [])

  // Synchroniser quand l'année change manuellement (clic/flèche/modal) hors drag et hors tirage
  const prevYearRef = useRef(selectedYear)
  useEffect(() => {
    if (isDragging || isSpinning || prevYearRef.current === selectedYear) {
      prevYearRef.current = selectedYear
      return
    }
    prevYearRef.current = selectedYear
    const baseTarget = -((selectedYear - START_YEAR) * STEP_DEG)
    const next = rotationRef.current + shortestAngleDiff(rotationRef.current, baseTarget)
    setSyncedRotation(next)
  }, [selectedYear, isDragging, isSpinning, setSyncedRotation])

  const getPointerAngle = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return 0
    const rect = svg.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI
  }

  const snapYearFromRotation = useCallback(
    (rot: number) => {
      const normalizedIndex = Math.round(normalizeAngle(-rot) / STEP_DEG) % TOTAL_YEARS
      const nextYear = START_YEAR + normalizedIndex
      onSelectYear(Math.max(START_YEAR, Math.min(END_YEAR, nextYear)))
    },
    [onSelectYear],
  )

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isSpinning) return
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    const distRatio = Math.hypot(dx, dy) / (rect.width / 2)
    if (distRatio < 0.44) return

    const angle = getPointerAngle(e.clientX, e.clientY)
    dragState.current = {
      active: true,
      lastAngle: angle,
      accumRot: rotationRef.current,
    }
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragState.current.active || isSpinning) return
    const angle = getPointerAngle(e.clientX, e.clientY)
    const delta = shortestAngleDiff(dragState.current.lastAngle, angle)
    dragState.current.lastAngle = angle
    dragState.current.accumRot += delta
    setSyncedRotation(dragState.current.accumRot)
    snapYearFromRotation(dragState.current.accumRot)
  }

  const handlePointerUp = () => {
    if (!dragState.current.active) return
    dragState.current.active = false
    setIsDragging(false)
  }

  const stepYear = (delta: number) => {
    if (isSpinning) return
    const next = START_YEAR + ((selectedYear - START_YEAR + delta + TOTAL_YEARS) % TOTAL_YEARS)
    onSelectYear(next)
  }

  useImperativeHandle(ref, () => ({
    spinRandom: handleSpinRandom,
  }))

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isSpinning) return
    if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return
    e.preventDefault()
    stepYear(e.deltaY + e.deltaX > 0 ? 1 : -1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isSpinning) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      stepYear(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      stepYear(-1)
    }
  }

  // Au clic sur JOUER : la roue tourne 3 secondes puis l'aiguille s'arrête seule sur une année aléatoire
  const handleSpinRandom = () => {
    if (isSpinning) return

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    if (modalTimerRef.current !== null) window.clearTimeout(modalTimerRef.current)

    // Utiliser targetYear si fourni, sinon générer aléatoire
    let finalTargetYear: number
    if (targetYear !== undefined) {
      finalTargetYear = targetYear
    } else {
      finalTargetYear = START_YEAR + Math.floor(Math.random() * TOTAL_YEARS)
      if (finalTargetYear === selectedYear) {
        finalTargetYear = START_YEAR + ((finalTargetYear - START_YEAR + 7) % TOTAL_YEARS)
      }
    }

    const startRot = rotationRef.current
    const baseTarget = -((finalTargetYear - START_YEAR) * STEP_DEG)
    const forwardDelta = normalizeAngle(baseTarget - startRot)
    const fullTurns = (5 + Math.floor(Math.random() * 2)) * 360
    const totalDelta = fullTurns + forwardDelta

    setIsSpinning(true)
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(elapsed / SPIN_DURATION_MS, 1)
      // Décélération progressive réaliste sur 3 secondes
      const eased = 1 - Math.pow(1 - t, 4)
      const currentRot = startRot + totalDelta * eased
      setSyncedRotation(currentRot)

      // Vibration mécanique de l'aiguille au passage de chaque graduation
      const speedFactor = Math.pow(1 - t, 2)
      const tickPhase = (currentRot / STEP_DEG) * Math.PI * 2
      setNeedleTilt(Math.sin(tickPhase) * 14 * speedFactor)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        rafRef.current = null
        setNeedleTilt(0)
        prevYearRef.current = finalTargetYear
        onSelectYear(finalTargetYear)
        setIsSpinning(false)

        modalTimerRef.current = window.setTimeout(() => {
          onLandRandomYear(finalTargetYear)
        }, 500)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
  }

  const yearNodes = useMemo(
    () =>
      YEARS.map((year, i) => {
        const slotAngle = i * STEP_DEG
        const rad = ((slotAngle - 90) * Math.PI) / 180
        const isMajor = year === START_YEAR || year === END_YEAR || year % 5 === 0
        const tickInner = isMajor ? TICK_OUTER_R - 14 : TICK_OUTER_R - 8
        return {
          year,
          slotAngle,
          isMajor,
          tx1: CENTER + Math.cos(rad) * tickInner,
          ty1: CENTER + Math.sin(rad) * tickInner,
          tx2: CENTER + Math.cos(rad) * TICK_OUTER_R,
          ty2: CENTER + Math.sin(rad) * TICK_OUTER_R,
          lx: CENTER + Math.cos(rad) * LABEL_R,
          ly: CENTER + Math.sin(rad) * LABEL_R,
        }
      }),
    [],
  )

  return (
    <section aria-label="Roue du temps 2006 à 2046" className="flex flex-col items-center">
      <div
        role="slider"
        tabIndex={0}
        aria-label="Faire tourner la roue du temps entre 2006 et 2046"
        aria-valuemin={START_YEAR}
        aria-valuemax={END_YEAR}
        aria-valuenow={selectedYear}
        onKeyDown={handleKeyDown}
        onWheel={handleWheel}
        className="relative flex h-[320px] w-[320px] select-none items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0] sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]"
      >
        {/* Halo vert cyan de profondeur */}
        <div
          className={`pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(0,184,176,0.18)_0%,rgba(6,182,212,0.06)_58%,transparent_76%)] transition-shadow duration-300 ${
            isSpinning
              ? 'shadow-[0_0_70px_-8px_rgba(0,184,176,0.7)]'
              : 'shadow-[0_24px_60px_-18px_rgba(0,184,176,0.38)]'
          }`}
          aria-hidden
        />

        {/* Aiguille fixe bien visible à 12h qui pointe l'année d'arrêt */}
        <div
          className="pointer-events-none absolute -top-2.5 left-1/2 z-40 -translate-x-1/2"
          style={{
            transform: `translateX(-50%) rotate(${needleTilt}deg)`,
            transformOrigin: '50% 6px',
          }}
          aria-hidden
        >
          <svg
            width="32"
            height="40"
            viewBox="0 0 32 40"
            className="drop-shadow-[0_4px_10px_rgba(0,184,176,0.65)]"
          >
            <circle cx="16" cy="7" r="5" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="2" />
            <path
              d="M7 12 L25 12 L16 37 Z"
              fill="#00B8B0"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 460 460"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative z-10 h-full w-full touch-none ${
            isSpinning ? 'cursor-wait' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <defs>
            <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
              <stop offset="56%" stopColor="#FFFFFF" />
              <stop offset="84%" stopColor="#E6FAF8" />
              <stop offset="100%" stopColor="#C8F1EE" />
            </radialGradient>
            <filter id="cyanBeacon" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx={CENTER}
            cy={CENTER}
            r={220}
            fill="url(#wheelGlow)"
            stroke="#00B8B0"
            strokeOpacity={0.32}
            strokeWidth={2}
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={169}
            fill="#FFFFFF"
            stroke="#00B8B0"
            strokeOpacity={0.22}
            strokeWidth={1.5}
          />

          {/* Halo lumineux vert cyan sous l'aiguille à 12h */}
          <circle
            cx={CENTER}
            cy={CENTER - LABEL_R}
            r={22}
            fill="#00B8B0"
            fillOpacity={isSpinning ? 0.18 : 0.28}
            filter="url(#cyanBeacon)"
          />

          {/* Cadran rotatif exact autour de (230, 230) avec les 41 années (2006–2046) */}
          <g transform={`rotate(${rotation} ${CENTER} ${CENTER})`}>
            {yearNodes.map((node) => {
              const isSelected = !isSpinning && node.year === selectedYear
              const isDone = completedYears.includes(node.year)
              const screenAngle = normalizeAngle(node.slotAngle + rotation)
              const flip = screenAngle > 180
              const textRotation = flip ? node.slotAngle + 90 : node.slotAngle - 90

              return (
                <g
                  key={node.year}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (!isSpinning) onSelectYear(node.year)
                  }}
                  className={isSpinning ? 'cursor-wait' : 'cursor-pointer'}
                >
                  <circle cx={node.lx} cy={node.ly} r={14} fill="transparent" />

                  <line
                    x1={node.tx1}
                    y1={node.ty1}
                    x2={node.tx2}
                    y2={node.ty2}
                    stroke={
                      isSelected
                        ? '#00B8B0'
                        : isDone
                          ? '#06B6D4'
                          : node.isMajor
                            ? '#00A39C'
                            : '#8CE3DE'
                    }
                    strokeWidth={isSelected ? 3.5 : node.isMajor ? 2 : 1.2}
                    strokeLinecap="round"
                  />

                  <text
                    x={node.lx}
                    y={node.ly}
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${textRotation} ${node.lx} ${node.ly})`}
                    className={`font-mono transition-colors ${
                      isSelected
                        ? 'fill-[#008C85] text-[12px] font-bold'
                        : node.isMajor
                          ? 'fill-[#0B1F3A] text-[9.5px] font-semibold'
                          : 'fill-[#0B1F3A]/70 text-[8.5px] font-medium'
                    }`}
                  >
                    {node.year}
                  </text>
                </g>
              )
            })}
          </g>

          {/* Anneau intérieur de profondeur */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={126}
            fill="#FFFFFF"
            stroke="#00B8B0"
            strokeOpacity={0.35}
            strokeWidth={2.5}
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={118}
            fill="none"
            stroke="#06B6D4"
            strokeOpacity={0.2}
            strokeWidth={1}
            strokeDasharray="3 5"
          />
        </svg>

        {/* Moyeu central (z-30) : Bouton JOUER uniquement */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center">
          <div className="pointer-events-auto flex h-[170px] w-[170px] items-center justify-center rounded-full bg-white shadow-[inset_0_2px_14px_rgba(0,184,176,0.18),0_12px_28px_-12px_rgba(11,31,58,0.2)] sm:h-[205px] sm:w-[205px] lg:h-[222px] lg:w-[222px]">
            <motion.button
              type="button"
              onClick={handleSpinRandom}
              disabled={isSpinning}
              whileHover={isSpinning ? undefined : { scale: 1.06 }}
              whileTap={isSpinning ? undefined : { scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00B8B0] to-[#06B6D4] px-7 py-3 font-display text-sm font-bold tracking-[0.2em] text-white shadow-[0_12px_26px_-6px_rgba(0,184,176,0.65)] transition hover:from-[#00A59E] hover:to-[#0891B2] disabled:cursor-wait disabled:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0] sm:px-8 sm:py-3.5 sm:text-base"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden />
              JOUER
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mise multiplicateur sous la roue */}
      <div
        role="group"
        aria-label="Choisir la mise"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#00B8B0]/30 bg-white p-1.5 shadow-sm"
      >
        <span className="pl-2.5 pr-1 font-display text-xs font-bold tracking-wider text-[#0B1F3A]">
          MISE
        </span>
        {([1, 2, 3] as StakeMultiplier[]).map((value) => {
          const active = stake === value
          return (
            <button
              key={value}
              type="button"
              disabled={isSpinning}
              onClick={() => onChangeStake(value)}
              aria-pressed={active}
              className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold transition ${
                active
                  ? 'bg-gradient-to-r from-[#00B8B0] to-[#06B6D4] text-white shadow-sm'
                  : 'text-[#0B1F3A] hover:bg-[#E6FAF8] hover:text-[#008C85]'
              }`}
            >
              ×{value}
            </button>
          )
        })}
      </div>
    </section>
  )
})
