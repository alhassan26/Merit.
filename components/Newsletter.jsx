'use client'
import { Mail, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import Title from './Title'

const Newsletter = () => {
    const [email, setEmail] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email.trim()) return

        setIsSubmitting(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        toast.success('Thanks for subscribing!')
        setEmail('')
        setIsSubmitting(false)
    }

    return (
        <section className="section bg-neutral-900" aria-labelledby="newsletter-heading">
            <div className="container">
                <div className="max-w-2xl mx-auto text-center">
                    <Title
                        id="newsletter-heading"
                        visibleButton={false}
                        title="Stay Updated"
                        description="Subscribe to get exclusive deals, new arrivals, and insider updates delivered straight to your inbox."
                    />
                    <form onSubmit={handleSubmit} className="mt-6">
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                            <div className="relative flex-1">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={20} aria-hidden="true" />
                                <input
                                    id="newsletter-email"
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input pl-12 pr-10 bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-brand-400 focus:ring-brand-900/30"
                                    disabled={isSubmitting}
                                    required
                                    autoComplete="email"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting || !email.trim()}
                                className="btn btn-primary btn-md whitespace-nowrap flex items-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Subscribing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Subscribe</span>
                                        <ArrowRight size={16} aria-hidden="true" />
                                    </>
                                )}
                            </button>
                        </div>
                        <p className="text-neutral-500 text-xs mt-3">We respect your privacy. Unsubscribe anytime.</p>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Newsletter