import { useContext } from 'react'
import { LoaderContext, type LoaderContextValue } from './loaderContextInstance'

export function useGlobalCoffeeLoader(): LoaderContextValue {
  const context = useContext(LoaderContext)
  if (!context) {
    throw new Error('useGlobalCoffeeLoader must be used inside a <LoaderProvider>.')
  }
  return context
}
