import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Home from './pages/Home'

const Introduction = lazy(() => import('./pages/Introduction'))
const Journey = lazy(() => import('./pages/Journey'))
const Results = lazy(() => import('./pages/Results'))
const Simulator = lazy(() => import('./pages/Simulator'))
const Commitment = lazy(() => import('./pages/Commitment'))

function App() {
  return (
    <AppProvider>
      <Router>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-water-light">Chargement...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/introduction" element={<Introduction />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/results" element={<Results />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/commitment" element={<Commitment />} />
          </Routes>
        </Suspense>
      </Router>
    </AppProvider>
  )
}

export default App
