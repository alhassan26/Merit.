'use client'
import Link from 'next/link'
import { HomeIcon } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
            <div className="mb-8">
                <span className="text-9xl font-bold text-neutral-200">404</span>
            </div>
            <h1 className="text-3xl font-semibold text-neutral-900 mb-4">Page Not Found</h1>
            <p className="text-neutral-500 mb-8 max-w-md">
                Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
            </p>
            <Link href="/" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                <HomeIcon size={18} />
                <span>Go back home</span>
            </Link>
        </div>
    )
}