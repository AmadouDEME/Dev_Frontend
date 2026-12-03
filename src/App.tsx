import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { siteConfig } from './config/site'
import { LandingPage } from './pages/LandingPage'
import { MuseumPage } from './pages/MuseumPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={siteConfig.routes.home} element={<LandingPage />} />
        <Route path={siteConfig.routes.museum} element={<MuseumPage />} />
        <Route path="*" element={<Navigate to={siteConfig.routes.home} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
