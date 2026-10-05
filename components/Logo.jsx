'use client'

import Link from 'next/link'

export function Logo({
  className = '',
  size = 'md',
  variant = 'default',
  showTagline = false
}) {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
    xl: 'text-5xl',
  }

  const taglineClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
  }

  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Merit - Home">
      <span className={`${sizeClasses[size]} font-bold tracking-tight text-neutral-900`}>
        Merit
      </span>
      {showTagline && (
        <span className={`${taglineClasses[size]} font-medium text-brand-600 hidden sm:inline-block`}>
          .
        </span>
      )}
      <span className="sr-only">Home</span>
    </Link>
  )
}

export default Logo