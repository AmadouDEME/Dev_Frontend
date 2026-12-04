import axios, { type AxiosRequestConfig } from 'axios'
import type { CoffeeLoader } from '@amadoudeme/litha-coffee-loader'
import type { LoaderContextValue } from '../loader/loaderContextInstance'

type LoaderLike = Pick<CoffeeLoader | LoaderContextValue, 'start' | 'stop' | 'setProgress'>

export const apiClient = axios.create({
  timeout: 15000,
})

const EXHIBITS_API_BASE_URL =
  (import.meta.env.VITE_EXHIBITS_API as string | undefined) || 'http://localhost:5000/api'

export interface Exhibit {
  id: string
  title: string
  year: number
  category: 'sante' | 'education' | 'science' | 'mystere'
  description: string
}

export async function getExhibits(category?: string): Promise<Exhibit[]> {
  try {
    const base = EXHIBITS_API_BASE_URL.replace(/\/$/, '')
    const url = category
      ? `${base}/exhibits?category=${encodeURIComponent(category)}`
      : `${base}/exhibits`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Erreur réseau lors de la récupération des œuvres')
    }
    return (await response.json()) as Exhibit[]
  } catch (error) {
    console.error('Erreur getExhibits:', error)
    return []
  }
}

/**
 * Executes an async API request wrapped with the Litha Coffee Loader (indeterminate mode).
 */
export async function requestWithLoader<T>(
  loader: LoaderLike,
  config: AxiosRequestConfig,
): Promise<T> {
  loader.start({ determinate: false })
  try {
    const response = await apiClient.request<T>(config)
    return response.data
  } finally {
    loader.stop()
  }
}

/**
 * Uploads FormData with real determinate progress (0 -> 100%) on the coffee loader.
 */
export async function uploadWithCoffeeProgress<T>(
  loader: LoaderLike,
  url: string,
  formData: FormData,
): Promise<T> {
  loader.start({ determinate: true })
  try {
    const response = await apiClient.post<T>(url, formData, {
      onUploadProgress: (event) => {
        if (!event.total) return
        const pct = Math.round((event.loaded * 100) / event.total)
        loader.setProgress(pct)
      },
    })
    loader.setProgress(100)
    return response.data
  } catch (error) {
    loader.stop()
    throw error
  }
}
