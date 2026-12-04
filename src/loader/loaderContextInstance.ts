import { createContext } from 'react'
import type { CoffeeDrink, StartOptions } from '@amadoudeme/litha-coffee-loader'

export type LoaderContextValue = {
  start: (options?: StartOptions) => void
  stop: () => void
  setProgress: (value: number) => void
  setDrink: (drink: CoffeeDrink) => void
  isLoading: boolean
}

export const LoaderContext = createContext<LoaderContextValue | null>(null)
