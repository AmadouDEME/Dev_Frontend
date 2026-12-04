import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { siteConfig } from './config/site'
import { HomePage } from './pages/HomePage'
import { LandingPage } from './pages/LandingPage'
import { MuseumPage } from './pages/MuseumPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={siteConfig.routes.home} element={<HomePage />} />
        <Route path="/portal" element={<LandingPage />} />
        <Route path={siteConfig.routes.museum} element={<MuseumPage />} />
        <Route path="*" element={<Navigate to={siteConfig.routes.home} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
