import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, CheckCircle2, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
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
  const [chosenAnswer, setChosenAnswer] = useState<number | null>(null)

  useEffect(() => {
    setChosenAnswer(null)
  }, [year])

  useEffect(() => {
    if (year === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [year, onClose])

  const entry = year !== null ? getAchievementForWheelYear(year) : null
  const isAlreadyDone = year !== null && completedYears.includes(year)
  const isQuizValidated =
    entry !== null && (isAlreadyDone || chosenAnswer === entry.quiz.answerIndex)

  const handleSelectChoice = (idx: number) => {
    if (!entry || year === null) return
    setChosenAnswer(idx)
    if (idx === entry.quiz.answerIndex) {
      onCompleteYear(year)
    }
  }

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

            {/* Zone Quiz */}
            <div className="mt-5 rounded-2xl border border-[#00B8B0]/30 bg-[#F4FCFB] p-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#008C85]">
                Défi {year} • Mise ×{stake}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">
                {entry.quiz.question}
              </p>

              <div className="mt-3 flex flex-col gap-2">
                {entry.quiz.choices.map((choice, idx) => {
                  const isChosen = chosenAnswer === idx
                  const isCorrect = idx === entry.quiz.answerIndex
                  const showResult = chosenAnswer !== null

                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => handleSelectChoice(idx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition sm:text-sm ${
                        showResult && isCorrect
                          ? 'border-[#00B8B0] bg-[#DCF8F6] text-[#0B1F3A]'
                          : showResult && isChosen && !isCorrect
                            ? 'border-rose-300 bg-rose-50 text-rose-900'
                            : 'border-[#00B8B0]/25 bg-white text-[#0B1F3A] hover:border-[#00B8B0] hover:bg-[#EBFBF9]'
                      }`}
                    >
                      <span>{choice}</span>
                      {showResult && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#008C85]" aria-hidden />
                      )}
                    </button>
                  )
                })}
              </div>

              {isQuizValidated && (
                <p className="mt-3 text-xs font-semibold text-[#008C85]">
                  Année validée (+{10 * stake} XP, +{stake} jeton{stake > 1 ? 's' : ''}).
                </p>
              )}
            </div>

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
