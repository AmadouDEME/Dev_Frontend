import { Coffee, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { LithaLoader } from '@amadoudeme/litha-coffee-loader/react'
import type { CoffeeDrink } from '@amadoudeme/litha-coffee-loader'
import logoKpsPingu from '../assets/logos/LOGO_KPS_PINGU.png'

const BREW_DURATION_MS = 8_000

type DrinkOption = {
  id: CoffeeDrink
  name: string
  tagline: string
  details: string
  accent: string
}

const DRINK_OPTIONS: DrinkOption[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    tagline: 'Court, intense & velouté',
    details: 'Une crema dorée généreuse et des notes de cacao grillé torréfiées aux granulés de bois.',
    accent: '#4B2C20',
  },
  {
    id: 'long',
    name: 'Café Long',
    tagline: 'Doux, chaud & parfumé',
    details: 'Une tasse généreuse aux arômes boisés et floraux, idéale pour savourer chaque instant.',
    accent: '#6F432A',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    tagline: 'Onctueux & irrésistible',
    details: 'Un cœur espresso corsé enveloppé d’une mousse de lait nuageuse et réconfortante.',
    accent: '#C69C6D',
  },
]

const LITHA_BREW_MESSAGES = [
  'Torréfaction artisanale aux granulés de bois…',
  'Les grains fraîchement moulus libèrent leurs arômes…',
  'Le café arrive en voilier-cargo jusqu’à votre tasse…',
  'Chauffage de l’eau à 92 °C pour révéler la crema…',
  'L’odeur du café chaud embaume déjà la pièce…',
  'Extraction lente d’une crema dorée et soyeuse…',
  'Encore quelques gouttes de pur plaisir…',
  'Préparation de votre pause Litha éco-responsable…',
]

type CoffeeEntryPageProps = {
  onComplete: (drink: CoffeeDrink) => void
}

export function CoffeeEntryPage({ onComplete }: CoffeeEntryPageProps) {
  const [selectedDrink, setSelectedDrink] = useState<CoffeeDrink>('cappuccino')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [brewing, setBrewing] = useState(false)
  const [progress, setProgress] = useState(0)

  const timerRef = useRef<number | null>(null)
  const progressRef = useRef(0)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current)
      }
    }
  }, [])

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const handleStartBrew = () => {
    if (brewing) return
    stopTimer()

    progressRef.current = 0
    setProgress(0)
    setBrewing(true)

    const startedAt = Date.now()
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      const nextProgress = Math.min(100, Math.floor((elapsed / BREW_DURATION_MS) * 100))

      if (nextProgress !== progressRef.current) {
        progressRef.current = nextProgress
        setProgress(nextProgress)
      }

      if (elapsed >= BREW_DURATION_MS) {
        progressRef.current = 100
        setProgress(100)
        stopTimer()
      }
    }, 100)
  }

  const handleLoaderClose = (reason: string) => {
    stopTimer()
    setBrewing(false)

    if (reason === 'complete' || progressRef.current >= 100) {
      onComplete(selectedDrink)
      return
    }

    progressRef.current = 0
    setProgress(0)
  }

  const activeDrink = DRINK_OPTIONS.find((item) => item.id === selectedDrink) ?? DRINK_OPTIONS[0]

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#FBF8F3] text-[#1F2421]">
      <header className="w-full border-b border-[#1F4E3D]/12 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1F4E3D]/25 bg-[#1F4E3D]/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            <Coffee className="h-4 w-4 text-[#4B2C20]" aria-hidden />
            <span>Pause Litha Espresso</span>
          </div>

          <img
            src={logoKpsPingu}
            alt="Logo du musée"
            className="h-10 w-auto object-contain sm:h-11"
            draggable={false}
          />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full rounded-3xl border border-[#C69C6D]/35 bg-white p-6 shadow-xl shadow-[#1F4E3D]/5 sm:p-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#1F4E3D]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1F4E3D]">
              Étape d’entrée • Nuit de l’Info
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#1F2421] sm:text-4xl">
              Offrez-vous une vraie pause café Litha Espresso
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C665F] sm:text-base">
              Laissez-vous tenter par nos grands crus éco-torréfiés en France : choisissez votre
              tasse et laissez infuser pendant{' '}
              <strong className="text-[#1F4E3D]">8 secondes</strong> avant d’entrer dans
              l’application.
            </p>
          </div>

          <fieldset className="mt-8">
            <legend className="mb-3 text-center text-xs font-bold uppercase tracking-widest text-[#5C665F]">
              Choisissez votre boisson
            </legend>

            <div className="grid gap-4 sm:grid-cols-3">
              {DRINK_OPTIONS.map((drink) => {
                const isSelected = selectedDrink === drink.id
                return (
                  <button
                    key={drink.id}
                    type="button"
                    onClick={() => setSelectedDrink(drink.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? 'border-[#1F4E3D] bg-[#FBF8F3] ring-2 ring-[#1F4E3D]/25'
                        : 'border-[#1F4E3D]/15 bg-white hover:border-[#C69C6D]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: drink.accent }}
                      >
                        <Coffee className="h-4 w-4" aria-hidden />
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          isSelected
                            ? 'bg-[#1F4E3D] text-white'
                            : 'bg-[#1F4E3D]/8 text-[#1F4E3D]'
                        }`}
                      >
                        {isSelected ? 'Sélectionné' : 'Choisir'}
                      </span>
                    </div>

                    <h2 className="mt-4 text-lg font-bold text-[#1F2421]">{drink.name}</h2>
                    <p className="text-xs font-semibold text-[#9A6E3E]">{drink.tagline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C665F]">{drink.details}</p>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#1F4E3D]/10 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-2 rounded-full border border-[#1F4E3D]/20 bg-[#FBF8F3] px-4 py-2 text-xs font-semibold text-[#1F2421] transition hover:border-[#1F4E3D]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#1F4E3D]" aria-hidden />
              ) : (
                <VolumeX className="h-4 w-4 text-[#5C665F]" aria-hidden />
              )}
              <span>{soundEnabled ? 'Son de fin activé' : 'Son de fin désactivé'}</span>
            </button>

            <button
              type="button"
              onClick={handleStartBrew}
              disabled={brewing}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#1F4E3D] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1F4E3D]/20 transition hover:bg-[#173B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E3D] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
            >
              <Coffee className="h-4 w-4" aria-hidden />
              <span>Préparer mon {activeDrink.name} (8 s)</span>
            </button>
          </div>
        </div>
      </main>

      <LithaLoader
        loading={brewing}
        progress={progress}
        drink={selectedDrink}
        sound={soundEnabled}
        readyDelay={1200}
        messages={LITHA_BREW_MESSAGES}
        onClose={handleLoaderClose}
      />
    </div>
  )
}
