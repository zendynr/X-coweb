import { useEffect, useRef, ReactNode, forwardRef } from 'react'
import { initButtonHover } from '../utils/animations'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    variant = 'primary', 
    onClick,
    type = 'button',
    className = ''
  }, ref) => {
    const buttonRef = useRef<HTMLButtonElement>(null)
    const actualRef = ref || buttonRef

    useEffect(() => {
      if (actualRef && 'current' in actualRef && actualRef.current) {
        initButtonHover(actualRef.current)
      }
    }, [actualRef])

    const baseClasses = 'px-8 py-3 text-base font-medium rounded-sm transition-all duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-primary-accent focus:ring-offset-2 focus:ring-offset-background'
    
    const variantClasses = variant === 'primary' 
      ? 'bg-primary-accent text-background hover:bg-primary-accent/90' 
      : 'border border-divider text-primary-text hover:border-primary-accent hover:text-primary-accent'

    return (
      <button
        ref={actualRef}
        type={type}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
