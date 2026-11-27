import styles from './Button.module.css'

interface ButtonProps {
  variant?: 'primary' | 'secondary'
  href?: string
  onClick?: (e: React.MouseEvent) => void
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  'aria-label'?: string
  disabled?: boolean
}

function Button({
  variant = 'primary',
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  'aria-label': ariaLabel,
  disabled = false,
}: ButtonProps) {
  const cls = [styles.button, variant === 'secondary' ? styles.secondary : styles.primary, className]
    .filter(Boolean)
    .join(' ')

  if (href !== undefined) {
    return (
      <a href={href} onClick={onClick} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel} disabled={disabled}>
      {children}
    </button>
  )
}

export default Button

