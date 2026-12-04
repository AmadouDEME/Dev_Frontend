import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  EXPLORE_THEMES,
  getAchievementsBySpace,
  type ExploreSpaceId,
  type MuseumAchievement,
} from '../../data/exploreSpaces'
import { AchievementDetail } from './AchievementDetail'
import { AchievementGallery } from './AchievementGallery'
import { ThemeAmbientLayer } from './SpaceVisuals'
import { ThemeHero } from './ThemeHero'
import { TimelineNavigation, type TimelineFilter } from './TimelineNavigation'

type MuseumThemeViewProps = {
  spaceId: ExploreSpaceId
  onClose: () => void
}

export function MuseumThemeView({ spaceId, onClose }: MuseumThemeViewProps) {
  const [filter, setFilter] = useState<TimelineFilter>('all')
  const [activeAchievement, setActiveAchievement] = useState<MuseumAchievement | null>(null)

  const rawMouseX = useMotionValue(0)
  const rawMouseY = useMotionValue(0)
  const mouseX = useSpring(rawMouseX, { stiffness: 140, damping: 22 })
  const mouseY = useSpring(rawMouseY, { stiffness: 140, damping: 22 })

  useEffect(() => {
    setFilter('all')
    setActiveAchievement(null)
  }, [spaceId])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeAchievement) {
          setActiveAchievement(null)
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeAchievement, onClose])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawMouseX.set(e.clientX / window.innerWidth - 0.5)
    rawMouseY.set(e.clientY / window.innerHeight - 0.5)
  }

  const theme = EXPLORE_THEMES[spaceId]
  const { past, future, all } = useMemo(() => getAchievementsBySpace(spaceId), [spaceId])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 overflow-y-auto bg-white text-[#0B1F3A]"
      role="dialog"
      aria-modal="true"
      aria-label={`Espace ${theme.title}`}
    >
      <ThemeAmbientLayer spaceId={spaceId} />

      {/* Barre supérieure glassmorphique moderne dédiée uniquement à cet espace */}
      <div className="sticky top-0 z-30 border-b border-[#00B8B0]/15 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/35 bg-[#E6FAF8] px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.14em] text-[#0B1F3A] transition hover:bg-[#00B8B0] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            RETOUR AU MUSÉE
          </button>

          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#008C85]">
            {theme.number} • {theme.title}
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-7 px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <ThemeHero
          theme={theme}
          mouseX={mouseX}
          mouseY={mouseY}
          onBackToMuseum={onClose}
        />

        <AnimatePresence mode="wait">
          {activeAchievement ? (
            <AchievementDetail
              key={activeAchievement.id}
              achievement={activeAchievement}
              theme={theme}
              items={all}
              onSelectAchievement={setActiveAchievement}
              onBackToGallery={() => setActiveAchievement(null)}
            />
          ) : (
            <motion.div
              key="gallery-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col gap-7"
            >
              <TimelineNavigation filter={filter} onChangeFilter={setFilter} />
              <AchievementGallery
                spaceId={spaceId}
                pastItems={past}
                futureItems={future}
                filter={filter}
                onDiscover={setActiveAchievement}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
