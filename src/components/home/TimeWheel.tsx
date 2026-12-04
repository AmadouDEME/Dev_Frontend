import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react'
import { useCallback, useMemo, useRef, useState } from 'react'

const START_YEAR = 2006
const END_YEAR = 2046
const DEFAULT_YEAR = 2026
const TOTAL_YEARS = END_YEAR - START_YEAR + 1 // 41 années : 2006 à 2046
const YEARS = Array.from({ length: TOTAL_YEARS }, (_, i) => START_YEAR + i)
const STEP_DEG = 360 / TOTAL_YEARS

const CENTER = 230
const LABEL_R = 190
const TICK_OUTER_R = 165

type TimeWheelProps = {
  selectedYear: number
  onSelectYear: (year: number) => void
  onPlay: () => void
  completedYears: number[]
}

function normalizeAngle(deg: number) {
  return ((deg % 360) + 360) % 360
}

function shortestAngleDiff(from: number, to: number) {
  return ((to - from + 540) % 360) - 180
}

export function TimeWheel({
  selectedYear,
  onSelectYear,
  onPlay,
  completedYears,
}: TimeWheelProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const dragState = useRef<{ active: boolean; lastAngle: number; accumRot: number }>({
    active: false,
    lastAngle: 0,
    accumRot: -((selectedYear - START_YEAR) * STEP_DEG),
  })

  const [isDragging, setIsDragging] = useState(false)
  const [liveRotation, setLiveRotation] = useState(-((selectedYear - START_YEAR) * STEP_DEG))

  const targetSnapRotation = useMemo(() => {
    const baseTarget = -((selectedYear - START_YEAR) * STEP_DEG)
    const diff = shortestAngleDiff(liveRotation, baseTarget)
    return liveRotation + diff
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedYear])

  const activeRotation = isDragging ? liveRotation : targetSnapRotation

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
      accumRot: activeRotation,
    }
    setLiveRotation(activeRotation)
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragState.current.active) return
    const angle = getPointerAngle(e.clientX, e.clientY)
    const delta = shortestAngleDiff(dragState.current.lastAngle, angle)
    dragState.current.lastAngle = angle
    dragState.current.accumRot += delta
    setLiveRotation(dragState.current.accumRot)
    snapYearFromRotation(dragState.current.accumRot)
  }

  const handlePointerUp = () => {
    if (!dragState.current.active) return
    dragState.current.active = false
    setIsDragging(false)
  }

  const stepYear = (delta: number) => {
    const next = START_YEAR + ((selectedYear - START_YEAR + delta + TOTAL_YEARS) % TOTAL_YEARS)
    onSelectYear(next)
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return
    e.preventDefault()
    stepYear(e.deltaY + e.deltaX > 0 ? 1 : -1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      stepYear(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      stepYear(-1)
    }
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
          className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(0,184,176,0.18)_0%,rgba(6,182,212,0.06)_58%,transparent_76%)] shadow-[0_24px_60px_-18px_rgba(0,184,176,0.38)]"
          aria-hidden
        />

        {/* Prisme lumineux fixe à 12h pour l'année active */}
        <div
          className="pointer-events-none absolute left-1/2 top-1.5 z-20 flex -translate-x-1/2 flex-col items-center sm:top-2"
          aria-hidden
        >
          <span className="h-3.5 w-1.5 rounded-full bg-[#00B8B0] shadow-[0_0_16px_rgba(0,184,176,1)]" />
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 460 460"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 h-full w-full cursor-grab touch-none active:cursor-grabbing"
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

          {/* Couronne extérieure */}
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

          {/* Halo lumineux vert cyan sous l'année active à 12h */}
          <circle
            cx={CENTER}
            cy={CENTER - LABEL_R}
            r={21}
            fill="#00B8B0"
            fillOpacity={0.24}
            filter="url(#cyanBeacon)"
          />

          {/* Cadran rotatif contenant les 41 années (2006–2046) */}
          <motion.g
            animate={{ rotate: activeRotation }}
            transition={
              isDragging
                ? { duration: 0 }
                : { type: 'spring', stiffness: 220, damping: 24 }
            }
            style={{ originX: `${CENTER}px`, originY: `${CENTER}px` }}
          >
            {yearNodes.map((node) => {
              const isSelected = node.year === selectedYear
              const isDone = completedYears.includes(node.year)
              const screenAngle = normalizeAngle(node.slotAngle + activeRotation)
              const flip = screenAngle > 180
              const textRotation = flip ? node.slotAngle + 90 : node.slotAngle - 90

              return (
                <g
                  key={node.year}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectYear(node.year)
                  }}
                  className="cursor-pointer"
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
                        ? 'fill-[#008C85] text-[11.5px] font-bold'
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
          </motion.g>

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

        {/* Moyeu central (z-30) : Année en grand + Bouton JOUER au milieu */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center">
          <div className="pointer-events-auto flex h-[170px] w-[170px] flex-col items-center justify-center rounded-full bg-white shadow-[inset_0_2px_14px_rgba(0,184,176,0.18),0_12px_28px_-12px_rgba(11,31,58,0.2)] sm:h-[205px] sm:w-[205px] lg:h-[222px] lg:w-[222px]">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepYear(-1)}
                aria-label="Année précédente"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#0B1F3A]/70 transition hover:bg-[#E6FAF8] hover:text-[#008C85]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <motion.span
                key={selectedYear}
                initial={{ scale: 0.88, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.16 }}
                className="min-w-[4.6rem] rounded-xl bg-[#E6FAF8] px-2.5 py-0.5 text-center font-mono text-2xl font-bold tracking-wider text-[#0B1F3A] shadow-[0_0_20px_rgba(0,184,176,0.3)] ring-1 ring-[#00B8B0]/50 sm:text-3xl"
              >
                {selectedYear}
              </motion.span>

              <button
                type="button"
                onClick={() => stepYear(1)}
                aria-label="Année suivante"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#0B1F3A]/70 transition hover:bg-[#E6FAF8] hover:text-[#008C85]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <motion.button
              type="button"
              onClick={onPlay}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00B8B0] to-[#06B6D4] px-6 py-2.5 font-display text-xs font-bold tracking-[0.2em] text-white shadow-[0_12px_26px_-6px_rgba(0,184,176,0.65)] transition hover:from-[#00A59E] hover:to-[#0891B2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0] sm:px-7 sm:py-3 sm:text-sm"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden />
              JOUER
            </motion.button>
          </div>
        </div>
      </div>

      {/* Contrôles directs sous la roue : sélection directe d'année + retour à 2026 */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <label className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-sm">
          <span className="text-[#008C85]">Année</span>
          <select
            aria-label="Sélection directe d'une année"
            value={selectedYear}
            onChange={(e) => onSelectYear(Number(e.target.value))}
            className="cursor-pointer bg-transparent font-mono font-bold text-[#0B1F3A] focus:outline-none"
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        {selectedYear !== DEFAULT_YEAR && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => onSelectYear(DEFAULT_YEAR)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00B8B0]/40 bg-[#E6FAF8] px-3.5 py-1.5 text-xs font-semibold text-[#008C85] transition hover:bg-[#00B8B0] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Revenir à 2026
          </motion.button>
        )}
      </div>
    </section>
  )
}
