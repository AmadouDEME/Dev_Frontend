import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAppContext } from '../context/AppContext'
import { calculateFootprint, getImpactCategory } from '../utils/calculator'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { TrendingUp, AlertCircle } from 'lucide-react'

const COLORS = {
  breakfast: '#20B8B0',
  clothing: '#F2B66D',
  transport: '#102C3A',
  habits: '#E4F5F2',
}

const categoryLabels = {
  breakfast: 'Petit-déjeuner',
  clothing: 'Vêtements',
  transport: 'Déplacements',
  habits: 'Habitudes',
}

const Results: React.FC = () => {
  const navigate = useNavigate()
  const { userAnswers } = useAppContext()

  const result = calculateFootprint(userAnswers)
  const impactCategory = getImpactCategory(result)

  const chartData = Object.entries(result.byCategory)
    .filter(([_, value]) => value > 0)
    .map(([category, value]) => ({
      name: categoryLabels[category as keyof typeof categoryLabels],
      value,
      category,
    }))

  const topImpact = result.breakdown
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)

  const handleSimulate = () => {
    navigate('/simulator')
  }

  const handleEngage = () => {
    navigate('/commitment')
  }

  return (
    <div className="min-h-screen bg-water-light p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-water-deep text-center mb-4">
          Mon empreinte eau
        </h1>
        <p className="text-lg text-gray-600 text-center mb-8">
          Voici l'estimation de ton empreinte eau basée sur tes habitudes
        </p>

        {/* Main result card */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="text-center mb-8">
            <div className="text-6xl font-display font-bold text-water-turquoise mb-2">
              {result.total.toFixed(1)}
            </div>
            <p className="text-gray-600">Unités d'empreinte eau</p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-water-light">
              <AlertCircle className="w-5 h-5 text-water-deep" />
              <span className="font-medium text-water-deep">
                Impact: {impactCategory}
              </span>
            </div>
          </div>

          {/* Chart */}
          <div className="h-64 mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.category as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Explanation */}
          <div className="bg-water-light rounded-xl p-6 mb-8">
            <p className="text-water-deep text-center">
              Tu viens de découvrir que ton quotidien mobilise de l'eau bien au-delà de ce que tu vois couler du robinet.
              L'essentiel de ton empreinte se cache dans l'eau virtuelle.
            </p>
          </div>

          {/* Top impacts */}
          <div>
            <h2 className="font-display font-bold text-xl text-water-deep mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Tes plus gros impacts
            </h2>
            <div className="space-y-3">
              {topImpact.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-water-deep">{item.label}</span>
                  <span className="font-bold text-water-turquoise">{item.value.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button size="lg" onClick={handleSimulate} variant="secondary">
            Simuler des changements
          </Button>
          <Button size="lg" onClick={handleEngage}>
            M'engager
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Results
