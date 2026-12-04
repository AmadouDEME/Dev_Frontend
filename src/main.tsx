import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/theme.css'
import './styles/animations.css'
import App from './App.tsx'
import { LoaderProvider } from './loader/LoaderContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoaderProvider options={{ drink: 'espresso' }}>
      <App />
    </LoaderProvider>
  </StrictMode>,
)
