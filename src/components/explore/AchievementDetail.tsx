import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, Calendar, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useEffect } from 'react'
import type { ExploreThemeMeta, MuseumAchievement } from '../../data/exploreSpaces'
import { SubjectIllustration } from './SpaceVisuals'

type AchievementDetailProps = {
  achievement: MuseumAchievement
  theme: ExploreThemeMeta
  items: MuseumAchievement[]
  onSelectAchievement: (item: MuseumAchievement) => void
  onBackToGallery: () => void
}

export function AchievementDetail({
  achievement,
  theme,
  items,
  onSelectAchievement,
  onBackToGallery,
}: AchievementDetailProps) {
  const isFuture = achievement.period === 'future'
  const currentIndex = items.findIndex((i) => i.id === achievement.id)
  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null
  const nextItem =
    currentIndex >= 0 && currentIndex < items.length - 1 ? items[currentIndex + 1] : null

  const rawX = useMotionValue(0.5)
  const rawY = useMotionValue(0.5)
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 22 })
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 22 })
  const rotateX = useTransform(smoothY, [0, 1], [5, -5])
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && prevItem) {
        onSelectAchievement(prevItem)
      } else if (e.key === 'ArrowRight' && nextItem) {
        onSelectAchievement(nextItem)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [prevItem, nextItem, onSelectAchievement])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width)
    rawY.set((e.clientY - rect.top) / rect.height)
  }

  const resetTilt = () => {
    rawX.set(0.5)
    rawY.set(0.5)
  }

  return (
    <motion.section
      key={achievement.id}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="achievement-detail-title"
      className="relative overflow-hidden rounded-[2rem] border border-[#00B8B0]/30 bg-white/95 p-6 shadow-[0_30px_75px_-26px_rgba(11,31,58,0.2)] backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToGallery}
          className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/35 bg-[#E6FAF8] px-4 py-2 font-display text-xs font-bold tracking-[0.16em] text-[#0B1F3A] transition hover:bg-[#00B8B0] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          RETOUR À LA GALERIE
        </button>

        <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#008C85]">
          0{currentIndex + 1} / 0{items.length} • {theme.title}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Grande illustration principale avec perspective 3D GPU */}
        <div
          className="lg:col-span-6"
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{ perspective: '1000px' }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative rounded-3xl border border-[#00B8B0]/25 bg-[#F6FCFC] p-3 shadow-[0_18px_40px_-20px_rgba(0,184,176,0.35)]"
          >
            <SubjectIllustration id={achievement.id} isFuture={isFuture} large />
          </motion.div>
        </div>

        {/* Présentation détaillée fidèle au sujet */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] ${
                isFuture
                  ? 'border border-[#06B6D4]/50 bg-[#E0F9FA] text-[#008C85]'
                  : 'bg-[#0B1F3A] text-white'
              }`}
            >
              {isFuture && <Sparkles className="h-3.5 w-3.5" aria-hidden />}
              {achievement.badge}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00B8B0]/30 bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#0B1F3A]">
              <Calendar className="h-3.5 w-3.5 text-[#008C85]" aria-hidden />
              {achievement.year
                ? `${achievement.year} • ${achievement.periodRange}`
                : achievement.periodRange}
            </span>
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#008C85]">
            {achievement.categoryLabel}
          </p>

          <h2
            id="achievement-detail-title"
            className="mt-2 font-display text-2xl font-bold leading-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl"
          >
            {achievement.title}
          </h2>

          <div className="mt-5 w-full rounded-2xl border border-[#00B8B0]/25 bg-[#F4FCFB] p-5">
            <p className="text-base leading-relaxed text-[#0B1F3A] sm:text-lg">
              {achievement.description}
            </p>
          </div>

          {isFuture && (
            <p className="mt-4 font-mono text-xs text-[#1E3A5F]">
              Projection — période {achievement.periodRange} (horizon potentiel, non encore réalisée).
            </p>
          )}
        </div>
      </div>

      {/* Navigation entre les 4 sujets de cet espace */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#00B8B0]/15 pt-5">
        <button
          type="button"
          disabled={!prevItem}
          onClick={() => prevItem && onSelectAchievement(prevItem)}
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] transition hover:bg-[#E6FAF8] disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          {prevItem ? prevItem.title : 'Début de la galerie'}
        </button>

        <button
          type="button"
          disabled={!nextItem}
          onClick={() => nextItem && onSelectAchievement(nextItem)}
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] transition hover:bg-[#E6FAF8] disabled:opacity-35"
        >
          {nextItem ? nextItem.title : 'Fin de la galerie'}
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </motion.section>
  )
}
