import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-water-turquoise'
  
  const variantClasses = {
    primary: 'bg-water-turquoise text-water-deep hover:bg-opacity-90',
    secondary: 'bg-water-sand text-water-deep hover:bg-opacity-90',
    outline: 'border-2 border-water-turquoise text-water-turquoise hover:bg-water-turquoise hover:text-water-deep',
  }
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
