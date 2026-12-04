import { useEffect, useState } from 'react'

declare global {
  interface Window {
    PinguGame?: {
      open: () => void
      close: () => void
      pageMode: () => void
      exitPageMode: () => void
    }
  }
}

const SCRIPT_ID = 'pingu-game-widget-script'

function getPinguApiBase(): string {
  const configured = (import.meta.env.VITE_PINGU_API as string | undefined) || ''
  return configured.replace(/\/$/, '')
}

function loadWidgetScript(onLoad?: () => void, onError?: () => void) {
  if (window.PinguGame) {
    onLoad?.()
    return
  }
  const existing = document.getElementById(SCRIPT_ID)
  if (existing) existing.remove()

  const apiBase = getPinguApiBase()
  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.src = `${apiBase}/widget/pingu-game.js`
  script.async = true
  script.dataset.api = apiBase
  script.dataset.trigger = '#pingu-icon, [data-pingu-trigger]'
  script.dataset.sprite = '/pingu-kps.png'
  script.onload = () => onLoad?.()
  script.onerror = () => onError?.()
  document.body.appendChild(script)
}

export function PinguWidgetLoader() {
  const [backendOffline, setBackendOffline] = useState(false)

  useEffect(() => {
    loadWidgetScript(() => setBackendOffline(false))

    const onTriggerClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const trigger = target?.closest('#pingu-icon, [data-pingu-trigger]')
      if (!trigger) return

      if (window.PinguGame) {
        setBackendOffline(false)
        return
      }

      event.preventDefault()
      loadWidgetScript(
        () => {
          setBackendOffline(false)
          window.PinguGame?.open()
        },
        () => setBackendOffline(true),
      )
    }

    document.addEventListener('click', onTriggerClick)
    return () => {
      document.removeEventListener('click', onTriggerClick)
    }
  }, [])

  const handleRetry = () => {
    loadWidgetScript(
      () => {
        setBackendOffline(false)
        window.PinguGame?.open()
      },
      () => setBackendOffline(true),
    )
  }

  if (!backendOffline) return null

  return (
    <div
      role="alert"
      className="fixed bottom-4 right-4 z-[120] max-w-sm rounded-2xl border border-[#00B8B0]/40 bg-white px-4 py-3 text-xs text-[#0B1F3A] shadow-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-[#008C85]">🐧 Jeu Pingu indisponible</p>
          <p className="mt-1 text-[#1E3A5F]">
            Impossible de joindre le serveur du jeu pour le moment.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-2.5 inline-flex items-center rounded-full bg-[#00B8B0] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#00A39C]"
          >
            Réessayer
          </button>
        </div>
        <button
          type="button"
          onClick={() => setBackendOffline(false)}
          className="rounded px-1.5 py-0.5 text-[#1E3A5F]/60 hover:bg-[#E6FAF8] hover:text-[#0B1F3A]"
          aria-label="Fermer l’alerte"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
