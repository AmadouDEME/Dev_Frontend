import { motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'

export type TimelineFilter = 'all' | 'past' | 'future'

type TimelineNavigationProps = {
  filter: TimelineFilter
  onChangeFilter: (filter: TimelineFilter) => void
}

const TABS: {
  id: TimelineFilter
  label: string
  period?: string
}[] = [
  { id: 'all', label: 'TOUTE LA FRISE', period: '2006–2046' },
  { id: 'past', label: 'RÉUSSITES DU PASSÉ', period: '2006–2026' },
  { id: 'future', label: 'RÉUSSITES POSSIBLES DU FUTUR', period: '2027–2046' },
]

export function TimelineNavigation({
  filter,
  onChangeFilter,
}: TimelineNavigationProps) {
  return (
    <nav
      aria-label="Frise temporelle de l'espace"
      className="flex flex-col gap-4 rounded-2xl border border-[#00B8B0]/20 bg-white/80 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-4 text-xs font-semibold text-[#0B1F3A]">
        <span className="inline-flex items-center gap-1.5 font-mono text-[#0B1F3A]">
          <Clock className="h-3.5 w-3.5 text-[#008C85]" aria-hidden />
          2006–2026 : PASSÉ
        </span>
        <span className="h-3 w-px bg-[#00B8B0]/30" aria-hidden />
        <span className="inline-flex items-center gap-1.5 font-mono text-[#008C85]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          2027–2046 : FUTUR POSSIBLE
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((tab) => {
          const active = filter === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeFilter(tab.id)}
              aria-pressed={active}
              className={`relative rounded-full px-4 py-2 text-xs font-bold tracking-[0.08em] transition ${
                active
                  ? 'text-white'
                  : 'border border-[#00B8B0]/25 bg-white text-[#0B1F3A] hover:border-[#00B8B0] hover:bg-[#E6FAF8]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="timeline-active-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00B8B0] to-[#06B6D4] shadow-[0_8px_20px_-6px_rgba(0,184,176,0.55)]"
                />
              )}
              <span className="relative z-10">
                {tab.label}
                {tab.period ? ` (${tab.period})` : ''}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
