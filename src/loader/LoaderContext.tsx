import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { CoffeeLoader, type CoffeeDrink, type CoffeeLoaderOptions, type StartOptions } from '@amadoudeme/litha-coffee-loader'
import { LoaderContext } from './loaderContextInstance'

type LoaderProviderProps = {
  children: ReactNode
  options?: CoffeeLoaderOptions
}

export function LoaderProvider({ children, options }: LoaderProviderProps) {
  const loaderRef = useRef<CoffeeLoader | null>(null)
  const optionsRef = useRef(options)
  optionsRef.current = options
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const instance = new CoffeeLoader({
      ...optionsRef.current,
      onClose: (reason) => {
        setIsLoading(false)
        optionsRef.current?.onClose?.(reason)
      },
    })
    loaderRef.current = instance

    return () => {
      instance.destroy()
      loaderRef.current = null
    }
  }, [])

  const start = useCallback((runOptions?: StartOptions) => {
    setIsLoading(true)
    loaderRef.current?.start({ ...optionsRef.current, ...runOptions })
  }, [])

  const stop = useCallback(() => {
    loaderRef.current?.stop()
  }, [])

  const setProgress = useCallback((value: number) => {
    loaderRef.current?.setProgress(value)
  }, [])

  const setDrink = useCallback((drink: CoffeeDrink) => {
    loaderRef.current?.setDrink(drink)
  }, [])

  return (
    <LoaderContext.Provider value={{ start, stop, setProgress, setDrink, isLoading }}>
      {children}
    </LoaderContext.Provider>
  )
}
