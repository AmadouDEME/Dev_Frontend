import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import ChoiceCard from '../components/ui/ChoiceCard'
import { useAppContext } from '../context/AppContext'
import { calculateFootprint, calculateWithSimulation } from '../utils/calculator'
import { journeyQuestions, categories } from '../data/questions'
import { ArrowLeft, TrendingDown, TrendingUp } from 'lucide-react'

const Simulator: React.FC = () => {
  const navigate = useNavigate()
  const { userAnswers, setSimulation } = useAppContext()
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null)
  const [newValue, setNewValue] = useState<string | null>(null)

  const originalResult = calculateFootprint(userAnswers)
  const simulatedResult = selectedCategory && selectedQuestion && newValue
    ? calculateWithSimulation(userAnswers, { category: selectedCategory, questionId: selectedQuestion, newValue })
    : originalResult

  const difference = originalResult.total - simulatedResult.total
  const percentageChange = originalResult.total > 0 ? (difference / originalResult.total) * 100 : 0

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setSelectedQuestion(null)
    setNewValue(null)
  }

  const handleQuestionSelect = (questionId: string) => {
    setSelectedQuestion(questionId)
    setNewValue(null)
  }

  const handleValueSelect = (value: string) => {
    setNewValue(value)
    setSimulation({ category: selectedCategory!, questionId: selectedQuestion!, newValue: value })
  }

  const handleEngage = () => {
    navigate('/commitment')
  }

  const handleBack = () => {
    navigate('/results')
  }

  const currentCategoryData = selectedCategory
    ? journeyQuestions[selectedCategory as keyof typeof journeyQuestions]
    : null

  const currentQuestionData = selectedQuestion && currentCategoryData
    ? currentCategoryData.questions.find((q) => q.id === selectedQuestion)
    : null

  return (
    <div className="min-h-screen bg-water-light p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <h1 className="font-display font-bold text-3xl text-water-deep">
            Water Trace Simulator
          </h1>
        </div>

        <p className="text-lg text-gray-600 mb-8">
          Modifie une habitude et observe immédiatement l'impact sur ton empreinte eau.
        </p>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Original */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="font-display font-bold text-xl text-water-deep mb-4">
              Ma journée actuelle
            </h2>
            <div className="text-4xl font-display font-bold text-water-deep mb-2">
              {originalResult.total.toFixed(1)}
            </div>
            <p className="text-gray-600">Unités d'empreinte eau</p>
          </div>

          {/* Simulated */}
          <div className={`rounded-2xl p-6 shadow-lg ${difference > 0 ? 'bg-green-50' : 'bg-white'}`}>
            <h2 className="font-display font-bold text-xl text-water-deep mb-4">
              Avec nouveau geste
            </h2>
            <div className="text-4xl font-display font-bold text-water-turquoise mb-2">
              {simulatedResult.total.toFixed(1)}
            </div>
            <p className="text-gray-600">Unités d'empreinte eau</p>
            {difference !== 0 && (
              <div className={`mt-4 flex items-center gap-2 ${difference > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {difference > 0 ? <TrendingDown className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
                <span className="font-bold">
                  {Math.abs(percentageChange).toFixed(0)}% {difference > 0 ? 'de réduction' : 'd\'augmentation'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Selection interface */}
        {!selectedCategory && (
          <div>
            <h2 className="font-display font-bold text-xl text-water-deep mb-4">
              Quelle habitude veux-tu modifier ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map((category) => {
                const catData = journeyQuestions[category as keyof typeof journeyQuestions]
                return (
                  <ChoiceCard
                    key={category}
                    title={catData.title}
                    description={catData.description}
                    onClick={() => handleCategorySelect(category)}
                  />
                )
              })}
            </div>
          </div>
        )}

        {selectedCategory && !selectedQuestion && currentCategoryData && (
          <div>
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)} className="mb-4">
              Changer de catégorie
            </Button>
            <h2 className="font-display font-bold text-xl text-water-deep mb-4">
              Quelle question ?
            </h2>
            <div className="space-y-4">
              {currentCategoryData.questions.map((question) => (
                <ChoiceCard
                  key={question.id}
                  title={question.question}
                  onClick={() => handleQuestionSelect(question.id)}
                />
              ))}
            </div>
          </div>
        )}

        {selectedQuestion && !newValue && currentQuestionData && (
          <div>
            <Button variant="outline" size="sm" onClick={() => setSelectedQuestion(null)} className="mb-4">
              Changer de question
            </Button>
            <h2 className="font-display font-bold text-xl text-water-deep mb-4">
              Nouvelle valeur
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestionData.options.map((option) => {
                const categoryAnswers = userAnswers[selectedCategory as keyof typeof userAnswers] as Record<string, string> | undefined
                const currentValue = categoryAnswers?.[selectedQuestion]
                const isOriginal = currentValue === option.id
                return (
                  <ChoiceCard
                    key={option.id}
                    title={option.label}
                    icon={<span className="text-4xl">{option.icon}</span>}
                    selected={newValue === option.id}
                    onClick={() => handleValueSelect(option.id)}
                    description={isOriginal ? '(Valeur actuelle)' : undefined}
                  />
                )
              })}
            </div>
          </div>
        )}

        {newValue && (
          <div className="mt-8 text-center">
            <Button size="lg" onClick={handleEngage}>
              M'engager avec ces changements
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Simulator
