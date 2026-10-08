'use client'
import { assets } from '@/assets/assets'
import { ArrowRight, ChevronRight, Settings, LayoutList } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'
import { useSession } from 'next-auth/react'

const Hero = () => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const { data: session, status } = useSession()
    const [hasStore, setHasStore] = React.useState(false)
    const [storeCheckLoading, setStoreCheckLoading] = React.useState(true)

    React.useEffect(() => {
        if (status === 'authenticated' && session?.user?.id) {
            const checkStore = async () => {
                try {
                    const res = await fetch('/api/stores')
                    const data = await res.json()
                    if (data.success) {
                        const store = data.data.find((s) => s.userId === session.user.id && s.status === 'approved')
                        setHasStore(!!store)
                    }
                } catch (error) {
                    console.error('Failed to check store:', error)
                } finally {
                    setStoreCheckLoading(false)
                }
            }
            checkStore()
        } else {
            setStoreCheckLoading(false)
        }
    }, [status, session])

    // Don't render the sell button while checking
    if (storeCheckLoading) {
        return (
            <section className="relative py-12 md:py-20 lg:py-28 mt-[-90] mb-[-100]">
                <div className="container">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-7 relative">
                            <div className="relative bg-neutral-900 rounded-3xl overflow-hidden animate-slide-up">
                                <div className="relative z-10 px-6 md:px-10 py-10 md:py-16 lg:py-20">
                                    <div className="animate-pulse space-y-6">
                                        <div className="h-4 bg-white/10 rounded w-1/4"></div>
                                        <div className="h-8 bg-white/10 rounded w-3/4"></div>
                                        <div className="h-6 bg-white/10 rounded w-1/2"></div>
                                        <div className="h-12 bg-white/10 rounded w-2/3 mt-8"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section className="relative py-12 md:py-20 lg:py-28 mt-[-90] mb-[-100]">
            <div className="container">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Main Hero Content */}
                    <div className="lg:col-span-7 relative">
                        <div className="relative bg-neutral-900 rounded-3xl overflow-hidden animate-slide-up">
                            <div className="relative z-10 px-6 md:px-10 py-10 md:py-16 lg:py-20">
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6 max-w-fit animate-fade-in">
                                    <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-xs">NEW SEASON</span>
                                    Free shipping on orders over {currency}50
                                    <ChevronRight className="size-4" aria-hidden="true" />
                                </div>

                                {/* Headline */}
                                <h1 className="heading-1 text-white max-w-2xl mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                                    Quality products,<br />
                                    <span className="text-brand-300">prices that merit</span>{' '}trust
                                </h1>

                                {/* Subheadline */}
                                <p className="text-lg md:text-xl text-white/80 max-w-xl mb-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
                                    Curated selection from trusted sellers. Fast delivery, easy returns, and prices that make sense.
                                </p>

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
                                    <a href="/shop" className="btn btn-lg bg-white text-neutral-900 hover:bg-white/90">
                                        Shop Now
                                        <ArrowRight size={18} aria-hidden="true" />
                                    </a>
                                    {hasStore ? (
                                        <a href="/store" className="btn btn-lg bg-white/10 text-white border border-white/20 hover:bg-white/20">
                                            <LayoutList size={18} aria-hidden="true" />
                                            Go to your store
                                        </a>
                                    ) : (
                                        <a href="/create-store" className="btn btn-lg bg-white/10 text-white border border-white/20 hover:bg-white/20">
                                            <Settings size={18} aria-hidden="true" />
                                            Sell on Merit
                                        </a>
                                    )}
                                </div>

                                {/* Trust Indicators */}
                                <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10 animate-fade-in" style={{ animationDelay: '400ms' }}>
                                    <div className="flex items-center gap-2 text-white/60 text-sm">
                                        <span className="font-medium text-white">Trusted by</span>
                                        <span>10,000+</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-white/60 text-sm">
                                        <div className="flex items-center gap-1.5">
                                            <span className="font-medium text-white">4.8</span>
                                            <span>★</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="font-medium text-white">2M+</span>
                                            <span>Orders</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="font-medium text-white">500+</span>
                                            <span>Sellers</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="absolute bottom-0 right-0 lg:bottom-[-20px] lg:right-[-40px] w-full md:w-1/2 lg:w-[55%] max-w-[500px] pointer-events-none">
                                <Image
                                    src={assets.hero_model_img}
                                    alt=""
                                    fill
                                    className="object-contain"
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 55%"
                                />
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                                <div className="absolute top-1/4 left-10 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl" />
                                <div className="absolute bottom-1/4 right-20 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl" />
                            </div>
                        </div>
                    </div>

                    {/* Feature Cards */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '150ms' }}>
                        <article className="group relative bg-neutral-100 rounded-2xl p-6 md:p-8 h-full transition-all duration-normal hover:shadow-lg hover:border-neutral-300 border border-neutral-200">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal rounded-2xl" />
                            <div className="relative z-10">
                                <div className="flex items-center justify-center w-14 h-14 bg-brand-100 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-normal">
                                    <Image
                                        src={assets.hero_product_img1}
                                        alt=""
                                        className="w-8 h-8 object-contain"
                                        width={32}
                                        height={32}
                                    />
                                </div>
                                <h3 className="heading-5 text-neutral-900 mb-2">Best Products</h3>
                                <p className="text-sm text-neutral-600 mb-4">Curated selection of top-rated items</p>
                                <a href="/shop" className="text-sm font-medium text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 group-hover:gap-2 transition-gap">
                                    View more
                                    <ArrowRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </article>

                        <article className="group relative bg-neutral-100 rounded-2xl p-6 md:p-8 h-full transition-all duration-normal hover:shadow-lg hover:border-neutral-300 border border-neutral-200">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal rounded-2xl" />
                            <div className="relative z-10">
                                <div className="flex items-center justify-center w-14 h-14 bg-brand-100 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-normal">
                                    <Image
                                        src={assets.hero_product_img2}
                                        alt=""
                                        className="w-8 h-8 object-contain"
                                        width={32}
                                        height={32}
                                    />
                                </div>
                                <h3 className="heading-5 text-neutral-900 mb-2">Up to 30% Off</h3>
                                <p className="text-sm text-neutral-600 mb-4">Seasonal discounts on favorites</p>
                                <a href="/shop" className="text-sm font-medium text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 group-hover:gap-2 transition-gap">
                                    View more
                                    <ArrowRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </article>

                        <article className="group relative bg-brand-50 rounded-2xl p-6 md:p-8 h-full border border-brand-100 transition-all duration-normal hover:shadow-lg hover:border-brand-200">
                            <div className="relative z-10">
                                <div className="flex items-center justify-center w-14 h-14 bg-brand-100 rounded-xl mb-4">
                                    <svg className="w-7 h-7 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                    </svg>
                                </div>
                                <h3 className="heading-5 text-neutral-900 mb-2">Free Returns</h3>
                                <p className="text-sm text-neutral-600 mb-4">7-day hassle-free return policy</p>
                                <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700 inline-flex items-center gap-1">
                                    Learn more
                                    <ArrowRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </article>

                        <article className="group relative bg-neutral-100 rounded-2xl p-6 md:p-8 h-full transition-all duration-normal hover:shadow-lg hover:border-neutral-300 border border-neutral-200">
                            <div className="relative z-10">
                                <div className="flex items-center justify-center w-14 h-14 bg-brand-100 rounded-xl mb-4">
                                    <svg className="w-7 h-7 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <h3 className="heading-5 text-neutral-900 mb-2">Secure Checkout</h3>
                                <p className="text-sm text-neutral-600 mb-4">100% secure payment processing</p>
                                <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700 inline-flex items-center gap-1">
                                    Learn more
                                    <ArrowRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                    </div>
                </div>

                {/* Categories Marquee */}
                <CategoriesMarquee />
            </div>
        </section>
    )
}

export default Hero