'use client'

import Link from 'next/link'
import { Crown } from 'lucide-react'

export function Logo({
  className = '',
  size = 'md',
  variant = 'default',
  showTagline = false,
  isPlus = false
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
      <span className="relative flex items-center">
        <span className={`${sizeClasses[size]} font-bold tracking-tight text-neutral-900`}>
          Merit
        </span>
        {isPlus && (
          <span className="absolute -top-1 -right-11 px-2 py-0.5 rounded-full flex items-center gap-1 text-white bg-amber-500 text-[10px] font-semibold">
            <Crown size={8} />
            Plus
          </span>
        )}
        {showTagline && (
          <span className={`${taglineClasses[size]} font-medium text-brand-600 hidden sm:inline-block`}>
            .
          </span>
        )}
      </span>
      <span className="sr-only">Home</span>
    </Link>
  )
}

export default Logo