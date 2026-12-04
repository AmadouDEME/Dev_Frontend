import { AnimatePresence } from 'framer-motion'
import { Coffee, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { CoffeeDrink } from '@amadoudeme/litha-coffee-loader'
import { MuseumThemeView } from '../components/explore/MuseumThemeView'
import { ExploreSection } from '../components/home/ExploreSection'
import { HomeHeader } from '../components/home/HomeHeader'
import type { SpaceId } from '../components/home/museumSpaces'
import { TimeWheel, type StakeMultiplier, type TimeWheelRef } from '../components/home/TimeWheel'
import { YearExperienceModal } from '../components/home/YearExperienceModal'

const DRINK_WELCOME_COPY: Record<CoffeeDrink, { label: string; note: string }> = {
  espresso: {
    label: 'Espresso',
    note: 'Savourez sa crema dorée et ses notes intenses de cacao grillé.',
  },
  long: {
    label: 'Café Long',
    note: 'Profitez de ses arômes boisés et de sa douceur réconfortante.',
  },
  cappuccino: {
    label: 'Cappuccino',
    note: 'Dégustez sa mousse onctueuse et son cœur espresso velouté.',
  },
}

type HomePageProps = {
  servedDrink?: CoffeeDrink | null
}

export function HomePage({ servedDrink }: HomePageProps) {
  const [bannerDismissed, setBannerDismissed] = useState(false)
  const [score, setScore] = useState(0)
  const [tokens, setTokens] = useState(0)
  const [completedYears, setCompletedYears] = useState<number[]>([])

  const [exploreOpen, setExploreOpen] = useState(true)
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

      setPendingYears(years.slice(1))
      setSelectedYear(year)
      setModalYear(year)
      setTargetYear(undefined)
    } else {
      const nextYear = pendingYears[0]
      setPendingYears(pendingYears.slice(1))
      setSelectedYear(nextYear)
      setModalYear(nextYear)
      setTargetYear(undefined)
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
    if (pendingYears.length > 0) {
      const nextYear = pendingYears[0]
      setTargetYear(nextYear)
      window.setTimeout(() => {
        wheelRef.current?.spinRandom()
      }, 500)
    } else {
      setPendingYears([])
      setTargetYear(undefined)
    }
  }

  return (
    <div className="flex min-h-[100svh] flex-col overflow-x-hidden bg-white text-[#0B1F3A]">
      <HomeHeader score={score} tokens={tokens} />

      {servedDrink && !bannerDismissed && (
        <div
          role="status"
          className="mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[#C69C6D]/45 bg-[#FBF8F3] px-4 py-3 text-xs text-[#1F2421] shadow-sm sm:px-5 sm:text-sm"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F4E3D] text-white">
              <Coffee className="h-4 w-4" aria-hidden />
            </span>
            <p className="leading-snug">
              <strong className="text-[#1F4E3D]">
                Bonne dégustation ! Votre {DRINK_WELCOME_COPY[servedDrink].label} Litha Espresso est servi.
              </strong>{' '}
              <span className="text-[#5C665F]">{DRINK_WELCOME_COPY[servedDrink].note}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Fermer le message de dégustation"
            className="rounded-full p-1 text-[#5C665F] transition hover:bg-[#1F4E3D]/10 hover:text-[#1F2421]"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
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

      <AnimatePresence>
        {selectedSpace && (
          <MuseumThemeView
            spaceId={selectedSpace}
            onClose={() => setSelectedSpace(null)}
          />
        )}
      </AnimatePresence>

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
