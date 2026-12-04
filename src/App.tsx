import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import type { CoffeeDrink } from '@amadoudeme/litha-coffee-loader'
import { siteConfig } from './config/site'
import { PinguWidgetLoader } from './components/pingu/PinguWidgetLoader'
import { CoffeeEntryPage } from './pages/CoffeeEntryPage'
import { HomePage } from './pages/HomePage'
import { LandingPage } from './pages/LandingPage'
import { MuseumPage } from './pages/MuseumPage'

function App() {
  const [servedDrink, setServedDrink] = useState<CoffeeDrink | null>(null)

  return (
    <BrowserRouter>
      <PinguWidgetLoader />
      <Routes>
        <Route
          path={siteConfig.routes.home}
          element={
            servedDrink ? (
              <HomePage servedDrink={servedDrink} />
            ) : (
              <CoffeeEntryPage onComplete={(drink) => setServedDrink(drink)} />
            )
          }
        />
        <Route path="/portal" element={<LandingPage />} />
        <Route path={siteConfig.routes.museum} element={<MuseumPage />} />
        <Route path="*" element={<Navigate to={siteConfig.routes.home} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
