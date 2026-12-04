import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Sparkles, X } from 'lucide-react'
import { useEffect } from 'react'
import { getAchievementForWheelYear } from '../../data/exploreSpaces'
import { SubjectIllustration } from '../explore/SpaceVisuals'

type YearExperienceModalProps = {
  year: number | null
  stake: number
  onClose: () => void
  completedYears: number[]
  onCompleteYear: (year: number) => void
}

export function YearExperienceModal({
  year,
  stake,
  onClose,
  completedYears,
  onCompleteYear,
}: YearExperienceModalProps) {
  useEffect(() => {
    if (year === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [year, onClose])

  // L'année affichée est validée automatiquement (plus de quiz)
  useEffect(() => {
    if (year !== null && !completedYears.includes(year)) {
      onCompleteYear(year)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year])

  const entry = year !== null ? getAchievementForWheelYear(year) : null

  return (
    <AnimatePresence>
      {entry && year !== null && (
        <motion.div
          key="year-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B1F3A]/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="year-experience-title"
        >
          <motion.div
            key={year}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-[#00B8B0]/40 bg-white p-6 shadow-[0_28px_70px_-15px_rgba(11,31,58,0.38)] sm:p-7"
          >
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00B8B0] via-[#06B6D4] to-[#00B8B0]"
              aria-hidden
            />

            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-3 py-1 font-mono text-xs font-bold text-white">
                  <Calendar className="h-3.5 w-3.5 text-[#00B8B0]" aria-hidden />
                  {year}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6FAF8] px-3 py-1 font-mono text-xs font-bold text-[#008C85]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  {entry.theme.title} • {entry.achievement.badge}
                </span>

                {entry.achievement.year && entry.achievement.year !== year && (
                  <span className="rounded-full border border-[#00B8B0]/30 bg-white px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#1E3A5F]">
                    Repère officiel : {entry.achievement.year}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fenêtre"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#00B8B0]/25 bg-white text-[#0B1F3A]/70 transition hover:bg-[#E6FAF8] hover:text-[#0B1F3A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <SubjectIllustration
                id={entry.achievement.id}
                isFuture={entry.achievement.period === 'future'}
              />
            </div>

            <h2
              id="year-experience-title"
              className="mt-4 font-display text-xl font-bold text-[#0B1F3A] sm:text-2xl"
            >
              {entry.achievement.title}
              {entry.achievement.year ? ` (${entry.achievement.year})` : ''}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#1E3A5F]">
              {entry.achievement.description}
            </p>

            <p className="mt-4 text-xs font-semibold text-[#008C85]">
              Année validée (+{10 * stake} XP, +{stake} jeton{stake > 1 ? 's' : ''}).
            </p>

            <div className="mt-5 flex justify-end border-t border-[#00B8B0]/15 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#00B8B0] px-6 py-2 text-xs font-bold tracking-wider text-white transition hover:bg-[#00A39C]"
              >
                RETOUR À LA ROUE
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
