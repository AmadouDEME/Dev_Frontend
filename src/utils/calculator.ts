import { waterFactors, categoryWeights } from '../data/waterFactors'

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

interface FootprintResult {
  total: number
  byCategory: {
    breakfast: number
    clothing: number
    transport: number
    habits: number
  }
  breakdown: {
    category: string
    questionId: string
    value: number
    label: string
  }[]
}

export const calculateFootprint = (answers: UserAnswers): FootprintResult => {
  const byCategory = {
    breakfast: 0,
    clothing: 0,
    transport: 0,
    habits: 0,
  }

  const breakdown: FootprintResult['breakdown'] = []

  // Breakfast
  if (answers.breakfast) {
    if (answers.breakfast.drink) {
      const value = waterFactors.breakfast.drink[answers.breakfast.drink as keyof typeof waterFactors.breakfast.drink] || 0
      byCategory.breakfast += value * categoryWeights.breakfast
      breakdown.push({
        category: 'breakfast',
        questionId: 'drink',
        value,
        label: `Boisson: ${answers.breakfast.drink}`,
      })
    }
    if (answers.breakfast.food) {
      const value = waterFactors.breakfast.food[answers.breakfast.food as keyof typeof waterFactors.breakfast.food] || 0
      byCategory.breakfast += value * categoryWeights.breakfast
      breakdown.push({
        category: 'breakfast',
        questionId: 'food',
        value,
        label: `Aliment: ${answers.breakfast.food}`,
      })
    }
  }

  // Clothing
  if (answers.clothing?.choice) {
    const value = waterFactors.clothing.choice[answers.clothing.choice as keyof typeof waterFactors.clothing.choice] || 0
    byCategory.clothing += value * categoryWeights.clothing
    breakdown.push({
      category: 'clothing',
      questionId: 'choice',
      value,
      label: `Vêtements: ${answers.clothing.choice}`,
    })
  }

  // Transport
  if (answers.transport?.choice) {
    const value = waterFactors.transport.choice[answers.transport.choice as keyof typeof waterFactors.transport.choice] || 0
    byCategory.transport += value * categoryWeights.transport
    breakdown.push({
      category: 'transport',
      questionId: 'choice',
      value,
      label: `Transport: ${answers.transport.choice}`,
    })
  }

  // Habits
  if (answers.habits) {
    if (answers.habits.showerDuration) {
      const value = waterFactors.habits.showerDuration[answers.habits.showerDuration as keyof typeof waterFactors.habits.showerDuration] || 0
      byCategory.habits += value * categoryWeights.habits
      breakdown.push({
        category: 'habits',
        questionId: 'showerDuration',
        value,
        label: `Douche: ${answers.habits.showerDuration}`,
      })
    }
    if (answers.habits.tapClosed) {
      const value = waterFactors.habits.tapClosed[answers.habits.tapClosed as keyof typeof waterFactors.habits.tapClosed] || 0
      byCategory.habits += value * categoryWeights.habits
      breakdown.push({
        category: 'habits',
        questionId: 'tapClosed',
        value,
        label: `Robinnet: ${answers.habits.tapClosed}`,
      })
    }
  }

  const total = Object.values(byCategory).reduce((sum, val) => sum + val, 0)

  return {
    total,
    byCategory,
    breakdown,
  }
}

export const calculateWithSimulation = (
  answers: UserAnswers,
  simulation: { category: string; questionId: string; newValue: string }
): FootprintResult => {
  const modifiedAnswers = {
    ...answers,
    [simulation.category]: {
      ...answers[simulation.category as keyof UserAnswers],
      [simulation.questionId]: simulation.newValue,
    },
  }

  return calculateFootprint(modifiedAnswers)
}

export const getImpactCategory = (result: FootprintResult): string => {
  const { total } = result
  if (total < 3) return 'Faible'
  if (total < 6) return 'Moyen'
  return 'Élevé'
}
