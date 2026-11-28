import { StrictMode } from 'react'
import { MotionConfig } from 'framer-motion'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './components/ThemeProvider'
import {usePrefersReducedMotion} from './hooks/usePrefersReducedMotion'

function MotionPreferences(){
  const reduced=usePrefersReducedMotion()
  return <MotionConfig reducedMotion={reduced?'always':'never'}><App /></MotionConfig>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <MotionPreferences />
    </ThemeProvider>
  </StrictMode>,
)
