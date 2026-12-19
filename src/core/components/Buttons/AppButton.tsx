import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type AppButtonVariant = 'primary' | 'secondary' | 'neon' | 'ghost'

interface AppButtonProps {
  /** Internal paths use the router; tel:, mailto: and https: links render a plain anchor. */
  href: string
  children: ReactNode
  variant?: AppButtonVariant
  isCompact?: boolean
  /** Leans towards the mouse on desktop. */
  isMagnetic?: boolean
  className?: string
  onClick?: () => void
  /** Router state for internal links. */
  state?: unknown
}

const variantClassNames: Record<AppButtonVariant, string> = {
  primary: 'app-btn-primary',
  secondary: 'app-btn-secondary',
  neon: 'app-btn-neon',
  ghost: 'app-btn-ghost'
}

const AppButton = ({ href, children, variant = 'primary', isCompact = false, isMagnetic = false, className = '', onClick, state }: AppButtonProps) => {
  const classNames = `app-btn ${variantClassNames[variant]} ${isCompact ? 'app-btn-compact' : ''} ${className}`
  const magneticProps = isMagnetic ? { 'data-magnetic': '' } : {}

  if (href.startsWith('/')) {
    return <Link to={href} state={state} className={classNames} onClick={onClick} {...magneticProps}>{children}</Link>
  }

  const externalProps = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return <a href={href} className={classNames} onClick={onClick} {...externalProps} {...magneticProps}>{children}</a>
}

export default AppButton
