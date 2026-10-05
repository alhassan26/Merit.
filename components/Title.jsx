'use client'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Title = ({ title, description, visibleButton = true, href = '' }) => {
    return (
        <div className='text-center max-w-2xl mx-auto mb-10 md:mb-12'>
            <h2 className='heading-3 md:heading-2 text-neutral-900'>{title}</h2>
            {description && (
                <p className='text-neutral-600 mt-3 text-base md:text-lg max-w-lg mx-auto'>{description}</p>
            )}
            {visibleButton && href && (
                <Link
                    href={href}
                    className='inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium text-sm mt-6 transition-colors duration-fast'
                >
                    View all
                    <ArrowRight size={16} aria-hidden="true" />
                </Link>
            )}
        </div>
    )
}

export default Title