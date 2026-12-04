import { AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { MuseumThemeView } from '../components/explore/MuseumThemeView'
import { ExploreSection } from '../components/home/ExploreSection'
import { HomeHeader } from '../components/home/HomeHeader'
import type { SpaceId } from '../components/home/museumSpaces'
import { TimeWheel, type StakeMultiplier, type TimeWheelRef } from '../components/home/TimeWheel'
import { YearExperienceModal } from '../components/home/YearExperienceModal'

export function HomePage() {
  const [score, setScore] = useState(0)
  const [tokens, setTokens] = useState(0)
  const [completedYears, setCompletedYears] = useState<number[]>([])

  const [exploreOpen, setExploreOpen] = useState(false)
  const [selectedSpace, setSelectedSpace] = useState<SpaceId | null>(null)
  const [selectedYear, setSelectedYear] = useState(2026)
  const [stake, setStake] = useState<StakeMultiplier>(2)
  const [modalYear, setModalYear] = useState<number | null>(null)
  const [pendingYears, setPendingYears] = useState<number[]>([])
  const [targetYear, setTargetYear] = useState<number | undefined>(undefined)
  const wheelRef = useRef<TimeWheelRef | null>(null)

  const handleToggleExplore = () => {
    setExploreOpen((prev) => {
      if (prev) setSelectedSpace(null)
      return !prev
    })
  }

  const handleSelectYear = (year: number) => {
    setSelectedYear(year)
  }

  const handleLandRandomYear = (year: number) => {
    // Si c'est le premier appel (pas d'années en attente), générer toutes les années
    if (pendingYears.length === 0) {
      const years: number[] = []
      const START_YEAR = 2006
      const END_YEAR = 2046
      const TOTAL_YEARS = END_YEAR - START_YEAR + 1

      while (years.length < stake) {
        const y = START_YEAR + Math.floor(Math.random() * TOTAL_YEARS)
        if (!years.includes(y) && y !== selectedYear) {
          years.push(y)
        }
      }

      setPendingYears(years.slice(1)) // Stocker les années restantes
      setSelectedYear(year)
      setModalYear(year)
      setTargetYear(undefined) // Réinitialiser targetYear après le premier spin
    } else {
      // Sinon, prendre la prochaine année en attente
      const nextYear = pendingYears[0]
      setPendingYears(pendingYears.slice(1))
      setSelectedYear(nextYear)
      setModalYear(nextYear)
      setTargetYear(undefined) // Réinitialiser targetYear après chaque spin
    }
  }

  const handleCompleteYear = (year: number) => {
    setCompletedYears((prev) => {
      if (prev.includes(year)) return prev
      setScore((s) => s + 10 * stake)
      setTokens((t) => t + stake)
      return [...prev, year]
    })
  }

  const handleCloseModal = () => {
    setModalYear(null)
    // S'il reste des années à traiter, lancer le prochain tour automatiquement
    if (pendingYears.length > 0) {
      const nextYear = pendingYears[0]
      setTargetYear(nextYear)
      // Attendre un peu avant de lancer le spin
      setTimeout(() => {
        if (wheelRef.current) {
          wheelRef.current.spinRandom()
        }
      }, 500)
    } else {
      // Plus d'années en attente, réinitialiser
      setPendingYears([])
      setTargetYear(undefined)
    }
  }

  return (
    <div className="flex min-h-[100svh] flex-col overflow-x-hidden bg-white text-[#0B1F3A]">
      <HomeHeader score={score} tokens={tokens} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
        {/* Alignement horizontal strict dès md+ : EXPLORER à gauche, Roue du temps à droite */}
        <div className="flex w-full flex-col items-center justify-between gap-8 md:flex-row md:items-center md:gap-6 lg:gap-12">
          <div className="flex w-full justify-center md:flex-1">
            <ExploreSection
              isOpen={exploreOpen}
              selectedSpace={selectedSpace}
              onToggleExplore={handleToggleExplore}
              onSelectSpace={setSelectedSpace}
            />
          </div>

          <div className="flex shrink-0 justify-center">
            <TimeWheel
              ref={wheelRef}
              selectedYear={selectedYear}
              onSelectYear={handleSelectYear}
              onLandRandomYear={handleLandRandomYear}
              stake={stake}
              onChangeStake={setStake}
              completedYears={completedYears}
              targetYear={targetYear}
            />
          </div>
        </div>
      </main>

      {/* Espaces d'exposition immersifs ouverts par les 4 boutons EXPLORER */}
      <AnimatePresence>
        {selectedSpace && (
          <MuseumThemeView
            spaceId={selectedSpace}
            onClose={() => setSelectedSpace(null)}
          />
        )}
      </AnimatePresence>

      {/* Fenêtre immersive ouverte après le tirage aléatoire sur la roue */}
      <YearExperienceModal
        year={modalYear}
        stake={stake}
        onClose={handleCloseModal}
        completedYears={completedYears}
        onCompleteYear={handleCompleteYear}
      />
    </div>
  )
}

export default HomePage
