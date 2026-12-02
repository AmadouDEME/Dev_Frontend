import React from 'react'

interface WaterDropProps {
  size?: number
  className?: string
  animated?: boolean
}

const WaterDrop: React.FC<WaterDropProps> = ({
  size = 48,
  className = '',
  animated = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={animated ? { animation: 'float 3s ease-in-out infinite' } : undefined}
    >
      <defs>
        <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#20B8B0" />
          <stop offset="100%" stopColor="#102C3A" />
        </linearGradient>
      </defs>
      <path
        d="M24 4C24 4 4 20 4 30C4 38.8366 11.1634 46 24 46C36.8366 46 44 38.8366 44 30C44 20 24 4 24 4Z"
        fill="url(#waterGradient)"
      />
      <path
        d="M24 10C24 10 8 22 8 30C8 36.6274 13.3726 42 24 42C34.6274 42 40 36.6274 40 30C40 22 24 10 24 10Z"
        fill="rgba(255,255,255,0.2)"
      />
    </svg>
  )
}

export default WaterDrop
