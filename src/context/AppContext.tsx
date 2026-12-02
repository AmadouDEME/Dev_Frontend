import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface UserAnswers {
  breakfast?: {
    drink?: string
    food?: string
  }
  clothing?: {
    choice?: string
  }
  transport?: {
    choice?: string
  }
  habits?: {
    showerDuration?: string
    tapClosed?: string
  }
}

interface SimulationScenario {
  category: string
  questionId: string
  newValue: string
}

interface AppContextType {
  currentStep: number
  setCurrentStep: (step: number) => void
  userAnswers: UserAnswers
  setUserAnswers: (answers: UserAnswers) => void
  updateAnswer: (category: string, questionId: string, value: string) => void
  footprint: number
  setFootprint: (value: number) => void
  selectedEngagements: string[]
  setSelectedEngagements: (engagements: string[]) => void
  toggleEngagement: (actionId: string) => void
  simulation: SimulationScenario | null
  setSimulation: (scenario: SimulationScenario | null) => void
  resetJourney: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const STORAGE_KEY = 'water-trace-journey'

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({})
  const [footprint, setFootprint] = useState(0)
  const [selectedEngagements, setSelectedEngagements] = useState<string[]>([])
  const [simulation, setSimulation] = useState<SimulationScenario | null>(null)

  // Charger depuis LocalStorage au montage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setUserAnswers(data.userAnswers || {})
        setCurrentStep(data.currentStep || 0)
        setSelectedEngagements(data.selectedEngagements || [])
      } catch (error) {
        console.error('Error loading from localStorage:', error)
      }
    }
  }, [])

  // Sauvegarder dans LocalStorage à chaque changement
  useEffect(() => {
    const data = {
      userAnswers,
      currentStep,
      selectedEngagements,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [userAnswers, currentStep, selectedEngagements])

  const updateAnswer = (category: string, questionId: string, value: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof UserAnswers],
        [questionId]: value,
      },
    }))
  }

  const toggleEngagement = (actionId: string) => {
    setSelectedEngagements((prev) => {
      if (prev.includes(actionId)) {
        return prev.filter((id) => id !== actionId)
      }
      if (prev.length >= 3) {
        return prev
      }
      return [...prev, actionId]
    })
  }

  const resetJourney = () => {
    setUserAnswers({})
    setCurrentStep(0)
    setFootprint(0)
    setSelectedEngagements([])
    setSimulation(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AppContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        userAnswers,
        setUserAnswers,
        updateAnswer,
        footprint,
        setFootprint,
        selectedEngagements,
        setSelectedEngagements,
        toggleEngagement,
        simulation,
        setSimulation,
        resetJourney,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
