import { motion, type MotionValue } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import type { ExploreThemeMeta } from '../../data/exploreSpaces'
import { ThemeVisualStage } from './SpaceVisuals'

type ThemeHeroProps = {
  theme: ExploreThemeMeta
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
  onBackToMuseum: () => void
}

export function ThemeHero({
  theme,
  mouseX,
  mouseY,
  onBackToMuseum,
}: ThemeHeroProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-[#00B8B0]/25 bg-white/85 p-6 shadow-[0_32px_80px_-30px_rgba(11,31,58,0.18)] backdrop-blur-xl sm:p-9 lg:p-11"
    >
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#00B8B0]/16 to-[#06B6D4]/8 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={onBackToMuseum}
            className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/40 bg-[#E6FAF8] px-4 py-2 font-display text-xs font-bold tracking-[0.16em] text-[#0B1F3A] shadow-sm transition hover:bg-[#00B8B0] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            RETOUR AU MUSÉE
          </button>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-[#00B8B0] to-[#06B6D4]" aria-hidden />
            <span className="font-mono text-xs font-bold tracking-[0.26em] text-[#008C85]">
              {theme.number} • {theme.ambianceLabel.toUpperCase()}
            </span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(2.3rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[0.04em] text-[#0B1F3A]">
            {theme.title}
          </h1>

          <div className="mt-5 border-l-2 border-[#00B8B0] pl-4">
            <p className="max-w-xl text-base leading-relaxed text-[#1E3A5F] sm:text-lg">
              {theme.introduction}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ThemeVisualStage spaceId={theme.id} mouseX={mouseX} mouseY={mouseY} />
        </div>
      </div>
    </motion.header>
  )
}
