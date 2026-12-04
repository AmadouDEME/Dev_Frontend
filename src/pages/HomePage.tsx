import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MuseumThemeView } from '../components/explore/MuseumThemeView'
import { ExploreSection } from '../components/home/ExploreSection'
import { HomeHeader } from '../components/home/HomeHeader'
import type { SpaceId } from '../components/home/museumSpaces'
import { TimeWheel } from '../components/home/TimeWheel'
import { YearExperienceModal } from '../components/home/YearExperienceModal'

export function HomePage() {
  const [score, setScore] = useState(0)
  const [tokens, setTokens] = useState(0)
  const [completedYears, setCompletedYears] = useState<number[]>([])

  const [exploreOpen, setExploreOpen] = useState(false)
  const [selectedSpace, setSelectedSpace] = useState<SpaceId | null>(null)
  const [selectedYear, setSelectedYear] = useState(2026)
  const [modalYear, setModalYear] = useState<number | null>(null)

  const handleToggleExplore = () => {
    setExploreOpen((prev) => {
      if (prev) setSelectedSpace(null)
      return !prev
    })
  }

  const handleSelectYear = (year: number) => {
    setSelectedYear(year)
  }

  const handlePlay = () => {
    setModalYear(selectedYear)
  }

  const handleModalChangeYear = (nextYear: number) => {
    setSelectedYear(nextYear)
    setModalYear(nextYear)
  }

  const handleCompleteYear = (year: number) => {
    setCompletedYears((prev) => {
      if (prev.includes(year)) return prev
      setScore((s) => s + 10)
      setTokens((t) => t + 1)
      return [...prev, year]
    })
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
              selectedYear={selectedYear}
              onSelectYear={handleSelectYear}
              onPlay={handlePlay}
              completedYears={completedYears}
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

      {/* Fenêtre immersive ouverte au clic sur JOUER */}
      <YearExperienceModal
        year={modalYear}
        onClose={() => setModalYear(null)}
        onChangeYear={handleModalChangeYear}
        completedYears={completedYears}
        onCompleteYear={handleCompleteYear}
      />
    </div>
  )
}

export default HomePage
