import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'
import type { MuseumAchievement } from '../../data/exploreSpaces'
import { AchievementCard } from './AchievementCard'
import type { TimelineFilter } from './TimelineNavigation'

type AchievementGalleryProps = {
  pastItems: MuseumAchievement[]
  futureItems: MuseumAchievement[]
  filter: TimelineFilter
  onDiscover: (achievement: MuseumAchievement) => void
}

export function AchievementGallery({
  pastItems,
  futureItems,
  filter,
  onDiscover,
}: AchievementGalleryProps) {
  const showPast = filter === 'all' || filter === 'past'
  const showFuture = filter === 'all' || filter === 'future'

  return (
    <div className="flex flex-col gap-8">
      <AnimatePresence mode="wait">
        {showPast && (
          <motion.section
            key="period-past"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            aria-labelledby="past-section-heading"
            className="rounded-3xl border border-[#0B1F3A]/12 bg-white/95 p-6 shadow-[0_20px_50px_-24px_rgba(11,31,58,0.16)] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1F3A]/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                  <Clock className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#008C85]">
                    2006–2026
                  </p>
                  <h2
                    id="past-section-heading"
                    className="font-display text-lg font-bold tracking-[0.08em] text-[#0B1F3A] sm:text-xl"
                  >
                    RÉUSSITES DU PASSÉ
                  </h2>
                </div>
              </div>
              <span className="rounded-full bg-[#0B1F3A] px-3 py-1 font-mono text-[0.68rem] font-bold tracking-[0.14em] text-white">
                HISTOIRE RÉALISÉE
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {pastItems.map((item, idx) => (
                <AchievementCard
                  key={item.id}
                  achievement={item}
                  index={idx}
                  onDiscover={onDiscover}
                />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showFuture && (
          <motion.section
            key="period-future"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            aria-labelledby="future-section-heading"
            className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#06B6D4]/45 bg-gradient-to-br from-[#F2FCFD] via-white to-[#DFF7F7] p-6 shadow-[0_24px_60px_-24px_rgba(6,182,212,0.3)] backdrop-blur-md sm:p-8"
          >
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#06B6D4]/15 blur-3xl"
              aria-hidden
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#06B6D4]/25 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00B8B0] to-[#06B6D4] text-white shadow-sm">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#008C85]">
                    2027–2046
                  </p>
                  <h2
                    id="future-section-heading"
                    className="font-display text-lg font-bold tracking-[0.08em] text-[#0B1F3A] sm:text-xl"
                  >
                    RÉUSSITES POSSIBLES DU FUTUR
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-[#06B6D4]/50 bg-[#E0F9FA] px-3 py-1 font-mono text-[0.68rem] font-bold tracking-[0.14em] text-[#008C85]">
                FUTUR POSSIBLE • HORIZONS
              </span>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {futureItems.map((item, idx) => (
                <AchievementCard
                  key={item.id}
                  achievement={item}
                  index={idx}
                  onDiscover={onDiscover}
                />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
