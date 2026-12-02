import React from 'react'

interface ChoiceCardProps {
  icon?: React.ReactNode
  title: string
  description?: string
  selected?: boolean
  onClick: () => void
  disabled?: boolean
}

const ChoiceCard: React.FC<ChoiceCardProps> = ({
  icon,
  title,
  description,
  selected = false,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`
        w-full p-6 rounded-2xl border-2 transition-all duration-200
        focus-visible:outline focus-visible:outline-4 focus-visible:outline-water-turquoise
        ${selected
          ? 'border-water-turquoise bg-water-light'
          : 'border-gray-200 bg-white hover:border-water-turquoise hover:bg-water-light'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {icon && (
        <div className="mb-3 text-water-turquoise">
          {icon}
        </div>
      )}
      <h3 className="font-display font-bold text-lg text-water-deep mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-600">
          {description}
        </p>
      )}
    </button>
  )
}

export default ChoiceCard
