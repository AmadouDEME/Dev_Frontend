import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import ChoiceCard from '../components/ui/ChoiceCard'
import ProgressBar from '../components/ui/ProgressBar'
import { journeyQuestions, categories } from '../data/questions'
import { useAppContext } from '../context/AppContext'
import { calculateFootprint } from '../utils/calculator'
import { ArrowLeft } from 'lucide-react'

const Journey: React.FC = () => {
  const navigate = useNavigate()
  const { userAnswers, updateAnswer, setFootprint, setCurrentStep } = useAppContext()
  
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const currentCategory = categories[currentCategoryIndex]
  const categoryData = journeyQuestions[currentCategory as keyof typeof journeyQuestions]
  const currentQuestion = categoryData.questions[currentQuestionIndex]
  const totalQuestions = categories.reduce((sum, cat) => sum + journeyQuestions[cat].questions.length, 0)
  const currentQuestionNumber = categories.slice(0, currentCategoryIndex).reduce(
    (sum, cat) => sum + journeyQuestions[cat].questions.length,
    0
  ) + currentQuestionIndex + 1

  useEffect(() => {
    // Load existing answers
    if (userAnswers[currentCategory]) {
      const categoryAnswers = userAnswers[currentCategory as keyof typeof userAnswers] as Record<string, string>
      setAnswers(categoryAnswers)
    }
  }, [currentCategory, userAnswers])

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value }
    setAnswers(newAnswers)
    updateAnswer(currentCategory, currentQuestion.id, value)

    // Move to next question or category
    setTimeout(() => {
      if (currentQuestionIndex < categoryData.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setAnswers({})
      } else if (currentCategoryIndex < categories.length - 1) {
        setCurrentCategoryIndex(currentCategoryIndex + 1)
        setCurrentQuestionIndex(0)
        setAnswers({})
      } else {
        // Calculate footprint and navigate to results
        const footprint = calculateFootprint(userAnswers)
        setFootprint(footprint.total)
        setCurrentStep(3)
        navigate('/results')
      }
    }, 300)
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (currentCategoryIndex > 0) {
      setCurrentCategoryIndex(currentCategoryIndex - 1)
      setCurrentQuestionIndex(journeyQuestions[categories[currentCategoryIndex - 1]].questions.length - 1)
    } else {
      navigate('/introduction')
    }
  }

  return (
    <div className="min-h-screen bg-water-light flex flex-col">
      {/* Header */}
      <div className="bg-water-deep text-white p-4">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleBack}
            className="mb-4 border-white text-white hover:bg-white hover:text-water-deep"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <h1 className="font-display font-bold text-2xl md:text-3xl mb-2">
            {categoryData.title}
          </h1>
          <p className="text-gray-300 mb-4">{categoryData.description}</p>
          <ProgressBar
            current={currentQuestionNumber}
            total={totalQuestions}
            label="Progression"
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-water-deep mb-8 text-center">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {currentQuestion.options.map((option) => (
              <ChoiceCard
                key={option.id}
                title={option.label}
                icon={<span className="text-4xl">{option.icon}</span>}
                selected={answers[currentQuestion.id] === option.id}
                onClick={() => handleAnswer(option.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-water-deep text-white p-4 text-center">
        <p className="text-sm text-gray-300">
          Étape {currentCategoryIndex + 1} sur {categories.length}
        </p>
      </div>
    </div>
  )
}

export default Journey
