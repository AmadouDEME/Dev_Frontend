import { AnimatePresence, motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import { MUSEUM_SPACES, type SpaceId } from './museumSpaces'

type ExploreSectionProps = {
  isOpen: boolean
  selectedSpace: SpaceId | null
  onToggleExplore: () => void
  onSelectSpace: (spaceId: SpaceId | null) => void
}

// 4 positions cardinales équilibrées autour du bouton EXPLORER
const ORBIT_OFFSETS: { x: number; y: number }[] = [
  { x: 0, y: -138 },
  { x: 172, y: 0 },
  { x: 0, y: 138 },
  { x: -172, y: 0 },
]

export function ExploreSection({
  isOpen,
  selectedSpace,
  onToggleExplore,
  onSelectSpace,
}: ExploreSectionProps) {
  return (
    <section
      aria-label="Découverte des catégories du musée"
      className="flex w-full flex-col items-center"
    >
      {/* Hauteur alignée avec la roue (380px sur md, 430px sur lg) */}
      <div
        className={`relative flex w-full flex-col items-center justify-center md:h-[380px] lg:h-[430px] ${
          isOpen ? 'md:w-[390px] lg:w-[512px]' : 'md:w-[200px] lg:w-[220px]'
        } transition-[width] duration-300`}
      >
        <div
          className={`relative flex flex-col items-center justify-center ${
            isOpen ? 'md:h-[360px] md:w-[512px] md:scale-[0.76] lg:scale-100' : ''
          }`}
        >
          {/* Anneau orbital + rayons connecteurs (md+) */}
          <AnimatePresence>
            {isOpen && (
              <motion.svg
                key="orbit-lines"
                viewBox="-256 -180 512 360"
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                aria-hidden
              >
                <ellipse
                  cx={0}
                  cy={0}
                  rx={172}
                  ry={138}
                  fill="none"
                  stroke="#00B8B0"
                  strokeOpacity={0.24}
                  strokeWidth={1.5}
                  strokeDasharray="4 6"
                />
                {ORBIT_OFFSETS.map((pos, idx) => (
                  <line
                    key={idx}
                    x1={0}
                    y1={0}
                    x2={pos.x}
                    y2={pos.y}
                    stroke="#00B8B0"
                    strokeOpacity={0.24}
                    strokeWidth={1.2}
                  />
                ))}
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Bouton central EXPLORER */}
          <div className="relative z-20 flex items-center justify-center">
            <span
              className="pointer-events-none absolute -inset-3 rounded-full bg-[#00B8B0]/15 blur-md"
              aria-hidden
            />
            <motion.button
              type="button"
              onClick={onToggleExplore}
              aria-expanded={isOpen}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-32 w-32 flex-col items-center justify-center gap-1.5 rounded-full border-4 border-white bg-gradient-to-br from-[#00C7BE] via-[#00B8B0] to-[#06B6D4] font-display text-white shadow-[0_18px_38px_-8px_rgba(0,184,176,0.6),inset_0_2px_6px_rgba(255,255,255,0.45)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0] sm:h-36 sm:w-36"
            >
              <span
                className="pointer-events-none absolute inset-1.5 rounded-full border border-white/35"
                aria-hidden
              />
              <Compass
                className={`h-6 w-6 transition-transform duration-500 ${
                  isOpen ? 'rotate-45' : ''
                }`}
                aria-hidden
              />
              <span className="text-xs font-bold tracking-[0.22em] sm:text-sm">
                EXPLORER
              </span>
            </motion.button>
          </div>

          {/* Déploiement orbital autour du bouton (md+) */}
          <AnimatePresence>
            {isOpen &&
              MUSEUM_SPACES.map((space, index) => {
                const Icon = space.icon
                const offset = ORBIT_OFFSETS[index]
                const isSelected = selectedSpace === space.id

                return (
                  <motion.button
                    key={`orbit-${space.id}`}
                    type="button"
                    onClick={() => onSelectSpace(isSelected ? null : space.id)}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                    animate={{ x: offset.x, y: offset.y, scale: 1, opacity: 1 }}
                    exit={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 22,
                      delay: index * 0.05,
                    }}
                    whileHover={{ y: offset.y - 4, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    aria-pressed={isSelected}
                    style={{
                      left: '50%',
                      top: '50%',
                      marginLeft: '-84px',
                      marginTop: '-37px',
                    }}
                    className={`group absolute z-10 hidden h-[74px] w-[168px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left backdrop-blur-sm transition-colors md:flex ${
                      isSelected
                        ? 'border-[#00B8B0] bg-[#E3FAF8] shadow-[0_14px_28px_-10px_rgba(0,184,176,0.45)]'
                        : 'border-[#00B8B0]/30 bg-white/95 shadow-[0_10px_24px_-12px_rgba(11,31,58,0.18)] hover:border-[#00B8B0] hover:bg-[#F3FCFC]'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#00B8B0] text-white'
                          : 'bg-[#E6FAF8] text-[#009E96] group-hover:bg-[#00B8B0] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-xs font-bold tracking-[0.08em] text-[#0B1F3A]">
                        {space.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[0.68rem] leading-tight text-[#1E3A5F]">
                        {space.subtitle}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
          </AnimatePresence>
        </div>

        {/* Grille responsive des 4 catégories sur téléphone (< md) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-spaces-grid"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 grid w-full grid-cols-1 gap-2.5 overflow-hidden sm:grid-cols-2 md:hidden"
            >
              {MUSEUM_SPACES.map((space, index) => {
                const Icon = space.icon
                const isSelected = selectedSpace === space.id

                return (
                  <motion.button
                    key={`mobile-${space.id}`}
                    type="button"
                    onClick={() => onSelectSpace(isSelected ? null : space.id)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    aria-pressed={isSelected}
                    className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-[#00B8B0] bg-[#E3FAF8] shadow-sm'
                        : 'border-[#00B8B0]/25 bg-white hover:border-[#00B8B0]'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                        isSelected
                          ? 'bg-[#00B8B0] text-white'
                          : 'bg-[#E6FAF8] text-[#009E96] group-hover:bg-[#00B8B0] group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-xs font-bold tracking-[0.08em] text-[#0B1F3A]">
                        {space.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#1E3A5F]">{space.subtitle}</p>
                    </div>
                  </motion.button>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
