'use client'
import { Star, ArrowRight, MessageSquare, CheckCircle, UserCircle, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const ProductDescription = ({ product }) => {
    const [selectedTab, setSelectedTab] = useState('Description')

    const averageRating = product.rating.length > 0
        ? product.rating.reduce((acc, item) => acc + item.rating, 0) / product.rating.length
        : 0

    const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
        const count = product.rating.filter(r => Math.round(r.rating) === stars).length
        const percentage = product.rating.length > 0 ? (count / product.rating.length) * 100 : 0
        return { stars, count, percentage }
    })

    return (
        <div className="space-y-12" role="tablist" aria-label="Product details">
            {/* Tabs */}
            <div className="flex border-b space-x-4 border-neutral-200" role="tablist">
                {['Description', 'Reviews', 'Specs'].map((tab) => (
                    <button
                        key={tab}
                        role="tab"
                        aria-selected={tab === selectedTab}
                        aria-controls={`panel-${tab.toLowerCase()}`}
                        id={`tab-${tab.toLowerCase()}`}
                        onClick={() => setSelectedTab(tab)}
                        className={`px-1 pb-4 text-sm font-medium transition-colors duration-fast  -mb-px ${
                            tab === selectedTab
                                ? 'border-brand-500 text-brand-600'
                                : 'text-neutral-400 hover:text-neutral-600'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Description Panel */}
            <div
                id="panel-description"
                role="tabpanel"
                aria-labelledby="tab-description"
                hidden={selectedTab !== 'Description'}
                className="animate-fade-in"
            >
                <div className="prose prose-neutral max-w-none">
                    <p className="text-neutral-600 leading-relaxed text-base">{product.description}</p>
                </div>

                {/* Store Info */}
                {product.store && (
                    <div className="mt-10 pt-8 border-t border-neutral-200 flex items-start gap-4">
                        <div className="relative w-16 h-16 flex-shrink-0">
                            <Image
                                src={product.store.logo}
                                alt={product.store.name}
                                fill
                                className="object-cover rounded-full ring-2 ring-neutral-200"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-neutral-500">Sold by</p>
                            <Link href={`/shop/${product.store.username}`} className="font-semibold text-neutral-900 hover:text-brand-600 transition-colors">
                                {product.store.name}
                            </Link>
                            <p className="text-sm text-neutral-500 mt-1">{product.store.description}</p>
                            <Link
                                href={`/shop/${product.store.username}`}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 mt-3 transition-colors"
                            >
                                Visit store
                                <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Reviews Panel */}
            <div
                id="panel-reviews"
                role="tabpanel"
                aria-labelledby="tab-reviews"
                hidden={selectedTab !== 'Reviews'}
                className="animate-fade-in"
            >
                {/* Review Summary */}
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                    <div className="text-center md:text-left">
                        <p className="text-5xl md:text-6xl font-bold text-neutral-900">{averageRating.toFixed(1)}</p>
                        <div className="flex items-center justify-center md:justify-start gap-1.5 mt-2">
                            {Array(5).fill('').map((_, index) => (
                                <Star
                                    key={index}
                                    size={20}
                                    className={`rating-star ${index < Math.round(averageRating) ? 'filled' : ''}`}
                                    fill={index < Math.round(averageRating) ? "#fbbf24" : "none"}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                            ))}
                        </div>
                        <p className="text-neutral-500 mt-2">{product.rating.length} reviews</p>
                    </div>

                    <div className="md:col-span-2 space-y-3">
                        {ratingDistribution.map(({ stars, percentage }) => (
                            <div key={stars} className="flex items-center gap-3">
                                <span className="text-sm text-neutral-600 w-10 text-right">{stars}★</span>
                                <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-brand-500 rounded-full transition-all duration-500"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm text-neutral-500 w-12">{Math.round(percentage)}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                    {product.rating.length === 0 ? (
                        <div className="text-center py-12">
                            <MessageSquare className="mx-auto text-neutral-300 mb-4" size={48} />
                            <h3 className="text-lg font-medium text-neutral-700 mb-2">No reviews yet</h3>
                            <p className="text-neutral-500">Be the first to review this product</p>
                        </div>
                    ) : (
                        product.rating.map((item, index) => (
                            <article key={index} className="card p-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-neutral-100 overflow-hidden">
                                        {item.user.image ? (
                                            <Image
                                                src={item.user.image}
                                                alt=""
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <User size={24} className="text-neutral-400" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <p className="font-medium text-neutral-900">{item.user.name}</p>
                                                <p className="text-sm text-neutral-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {Array(5).fill('').map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={14}
                                                        className={`rating-star ${i < item.rating ? 'filled' : ''}`}
                                                        fill={i < item.rating ? "#fbbf24" : "none"}
                                                        strokeWidth={2}
                                                        aria-hidden="true"
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-neutral-600 mt-3 leading-relaxed">{item.review}</p>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </div>

            {/* Specs Panel */}
            <div
                id="panel-specs"
                role="tabpanel"
                aria-labelledby="tab-specs"
                hidden={selectedTab !== 'Specs'}
                className="animate-fade-in"
            >
                <dl className="divide-y divide-neutral-200">
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Category</dt>
                        <dd className="font-medium text-neutral-900">{product.category}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Price</dt>
                        <dd className="font-medium text-neutral-900">${product.price.toLocaleString()}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Original Price</dt>
                        <dd className="font-medium text-neutral-900">${product.mrp.toLocaleString()}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Discount</dt>
                        <dd className="font-medium text-success">
                            {product.mrp > product.price
                                ? `${Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off`
                                : 'None'}
                        </dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Availability</dt>
                        <dd className="font-medium text-success flex items-center gap-1.5">
                            <CheckCircle size={16} aria-hidden="true" />
                            In Stock
                        </dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Shipping</dt>
                        <dd className="font-medium text-neutral-900">Free</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <dt className="text-neutral-500">Returns</dt>
                        <dd className="font-medium text-neutral-900">7 days</dd>
                    </div>
                    {product.store && (
                        <div className="grid grid-cols-2 gap-4 py-4">
                            <dt className="text-neutral-500">Seller</dt>
                            <dd className="font-medium text-neutral-900">{product.store.name}</dd>
                        </div>
                    )}
                </dl>
            </div>
        </div>
    )
}

export default ProductDescription