import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { MuseumAchievement } from '../../data/exploreSpaces'
import { SubjectIllustration } from './SpaceVisuals'

type AchievementCardProps = {
  achievement: MuseumAchievement
  index: number
  onDiscover: (achievement: MuseumAchievement) => void
}

export function AchievementCard({
  achievement,
  index,
  onDiscover,
}: AchievementCardProps) {
  const isFuture = achievement.period === 'future'

  const rawX = useMotionValue(0.5)
  const rawY = useMotionValue(0.5)
  const smoothX = useSpring(rawX, { stiffness: 260, damping: 24 })
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 24 })

  const rotateX = useTransform(smoothY, [0, 1], [6, -6])
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6])
  const spotX = useTransform(smoothX, [0, 1], [0, 100])
  const spotY = useTransform(smoothY, [0, 1], [0, 100])
  const spotlight = useMotionTemplate`radial-gradient(circle at ${spotX}% ${spotY}%, rgba(0, 184, 176, 0.16), transparent 60%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width)
    rawY.set((e.clientY - rect.top) / rect.height)
  }

  const resetTilt = () => {
    rawX.set(0.5)
    rawY.set(0.5)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{ perspective: '1000px' }}
      className="group relative"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-5 transition-shadow duration-300 ${
          isFuture
            ? 'border-dashed border-[#06B6D4]/55 bg-[#F4FCFD]/90 shadow-[0_20px_44px_-22px_rgba(6,182,212,0.4)] hover:shadow-[0_28px_56px_-18px_rgba(6,182,212,0.5)]'
            : 'border-[#00B8B0]/30 bg-white/95 shadow-[0_20px_44px_-22px_rgba(11,31,58,0.18)] hover:border-[#00B8B0] hover:shadow-[0_28px_56px_-18px_rgba(0,184,176,0.4)]'
        }`}
      >
        {/* Reflet lumineux GPU au passage de la souris */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
          aria-hidden
        />

        {/* Filigrane discret d'année pour le passé */}
        {achievement.year && (
          <span
            className="pointer-events-none absolute right-5 top-3 font-mono text-4xl font-bold tracking-tighter text-[#0B1F3A]/[0.05]"
            aria-hidden
          >
            {achievement.year}
          </span>
        )}

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[0.68rem] font-bold tracking-[0.12em] ${
              isFuture
                ? 'border border-[#06B6D4]/45 bg-[#E0F9FA] text-[#008C85]'
                : 'bg-[#0B1F3A] text-white'
            }`}
          >
            {achievement.badge}
          </span>

          <span className="font-mono text-xs font-bold text-[#008C85]">
            {achievement.year ?? achievement.periodRange}
          </span>
        </div>

        <div className="relative z-10 mt-4">
          <SubjectIllustration id={achievement.id} isFuture={isFuture} />
        </div>

        <div className="relative z-10 mt-5 flex flex-1 flex-col">
          <h3 className="font-display text-lg font-bold leading-snug text-[#0B1F3A]">
            {achievement.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#1E3A5F]">
            {achievement.description}
          </p>

          <button
            type="button"
            onClick={() => onDiscover(achievement)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00B8B0] to-[#06B6D4] px-4 py-3 font-display text-xs font-bold tracking-[0.18em] text-white shadow-[0_10px_24px_-8px_rgba(0,184,176,0.55)] transition hover:from-[#00A59E] hover:to-[#0891B2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
          >
            DÉCOUVRIR
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </motion.div>
    </motion.article>
  )
}
