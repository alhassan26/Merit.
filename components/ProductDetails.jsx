'use client'

import Link from "next/link"
import { addToCart } from "@/lib/features/cart/cartSlice"
import { Star, Tag, Truck, ShieldCheck, Heart, Share2, RotateCcw, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import Image from "next/image"
import Counter from "./Counter"
import { useDispatch, useSelector } from "react-redux"
import ProductDescription from "@/components/ProductDescription";


const ProductDetails = ({ product }) => {
    const productId = product.id
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    const cart = useSelector(state => state.cart.cartItems)
    const dispatch = useDispatch()
    const router = useRouter()

    const [mainImageIndex, setMainImageIndex] = useState(0)
    const [showLightbox, setShowLightbox] = useState(false)
    const [lightboxIndex, setLightboxIndex] = useState(0)

    const addToCartHandler = () => {
        dispatch(addToCart({ productId }))
    }

    const averageRating = product.rating.length > 0
        ? product.rating.reduce((acc, item) => acc + item.rating, 0) / product.rating.length
        : 0

    const discountPercent = product.mrp > product.price
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 0

    // Keyboard navigation for lightbox
    useEffect(() => {
        if (!showLightbox) return

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setShowLightbox(false)
            else if (e.key === 'ArrowLeft') setLightboxIndex(prev => (prev - 1 + product.images.length) % product.images.length)
            else if (e.key === 'ArrowRight') setLightboxIndex(prev => (prev + 1) % product.images.length)
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [showLightbox, product.images.length])

    const goToPrevImage = (e) => {
        e.stopPropagation()
        setMainImageIndex(prev => (prev - 1 + product.images.length) % product.images.length)
    }

    const goToNextImage = (e) => {
        e.stopPropagation()
        setMainImageIndex(prev => (prev + 1) % product.images.length)
    }

    const openLightbox = (index) => {
        setLightboxIndex(index)
        setShowLightbox(true)
        document.body.style.overflow = 'hidden'
    }

    const closeLightbox = () => {
        setShowLightbox(false)
        document.body.style.overflow = ''
    }

    return (
        <>
            {/* Product Details */}
            <section className="section" aria-labelledby="product-name">
                <div className="container">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-neutral-700 transition-colors">Home</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <Link href="/shop" className="hover:text-neutral-700 transition-colors">Shop</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <Link href={`/shop?category=${product.category}`} className="hover:text-neutral-700 transition-colors capitalize">{product.category}</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span className="text-neutral-900 truncate max-w-[200px]" aria-current="page">{product.name}</span>
                    </nav>

                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                        {/* Image Gallery */}
                        <div className="lg:col-span-6">
                            {/* Main Image */}
                            <div className="relative aspect-square bg-neutral-100 rounded-2xl overflow-hidden mb-4">
                                <button
                                    onClick={() => openLightbox(mainImageIndex)}
                                    className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                                    aria-label="Enlarge product image"
                                >
                                    <Image
                                        src={product.images[mainImageIndex]}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-opacity duration-300"
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </button>

                                {/* Navigation Arrows */}
                                {product.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={goToPrevImage}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 text-neutral-600 rounded-full hover:bg-white hover:text-neutral-900 hover:shadow-lg transition-all duration-fast"
                                            aria-label="Previous image"
                                        >
                                            <ChevronLeft size={20} aria-hidden="true" />
                                        </button>
                                        <button
                                            onClick={goToNextImage}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 text-neutral-600 rounded-full hover:bg-white hover:text-neutral-900 hover:shadow-lg transition-all duration-fast"
                                            aria-label="Next image"
                                        >
                                            <ChevronRight size={20} aria-hidden="true" />
                                        </button>
                                    </>
                                )}

                                {/* Discount Badge */}
                                {discountPercent > 0 && (
                                    <span className="absolute top-4 left-4 badge badge-error text-sm font-semibold px-3 py-1.5">
                                        -{discountPercent}%
                                    </span>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {product.images.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide" role="list" aria-label="Product images">
                                    {product.images.map((image, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setMainImageIndex(index)}
                                            className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-fast ${
                                                index === mainImageIndex
                                                    ? 'border-brand-500'
                                                    : 'border-transparent hover:border-neutral-300'
                                            }`}
                                            aria-label={`View image ${index + 1}`}
                                            aria-current={index === mainImageIndex ? 'true' : 'false'}
                                            role="listitem"
                                        >
                                            <Image
                                                src={image}
                                                alt=""
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="lg:col-span-6">
                            <div className="sticky top-24 lg:top-28 space-y-6">
                                {/* Category & Brand */}
                                <div className="flex items-center gap-3 flex-wrap">
                                    <span className="badge badge-brand text-sm">
                                        {product.category}
                                    </span>
                                    {product.store && (
                                        <span className="text-sm text-neutral-500">
                                            Sold by <span className="font-medium text-neutral-900">{product.store.name}</span>
                                        </span>
                                    )}
                                </div>

                                {/* Product Name */}
                                <h1 id="product-name" className="heading-2 md:heading-1 text-neutral-900">{product.name}</h1>

                                {/* Rating */}
                                <div className="flex items-center gap-4 flex-wrap">
                                    <div className="flex items-center gap-1.5" aria-label={`${averageRating.toFixed(1)} out of 5 stars`}>
                                        {Array(5).fill('').map((_, index) => (
                                            <Star
                                                key={index}
                                                size={18}
                                                className={`rating-star ${index < Math.round(averageRating) ? 'filled' : ''}`}
                                                fill={index < Math.round(averageRating) ? "#fbbf24" : "none"}
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm font-medium text-neutral-700">{averageRating.toFixed(1)}</span>
                                    <span className="text-sm text-neutral-500">({product.rating.length} reviews)</span>
                                </div>

                                {/* Price */}
                                <div className="flex items-baseline gap-4 flex-wrap">
                                    <span className="price price-current text-3xl md:text-4xl">
                                        {currency}{product.price.toLocaleString()}
                                    </span>
                                    {product.mrp > product.price && (
                                        <span className="price price-original text-xl md:text-2xl">
                                            {currency}{product.mrp.toLocaleString()}
                                        </span>
                                    )}
                                    {discountPercent > 0 && (
                                        <span className="badge badge-success text-base px-3 py-1.5 ml-auto">
                                            Save {discountPercent}%
                                        </span>
                                    )}
                                </div>

                                {/* Savings */}
                                {discountPercent > 0 && (
                                    <p className="text-sm text-success font-medium">
                                        You save {currency}{((product.mrp - product.price)).toLocaleString()} ({discountPercent}% off)
                                    </p>
                                )}

                                {/* Trust Badges */}
                                <div className="flex flex-wrap gap-3 pt-2 border-t border-neutral-200">
                                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                                        <Truck className="text-brand-600" size={16} aria-hidden="true" />
                                        <span>Free shipping</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                                        <ShieldCheck className="text-brand-600" size={16} aria-hidden="true" />
                                        <span>Secure payment</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                                        <RotateCcw className="text-brand-600" size={16} aria-hidden="true" />
                                        <span>7-day returns</span>
                                    </div>
                                </div>

                                {/* Quantity & Add to Cart */}
                                <div className="space-y-4 pt-2 border-t border-neutral-200">
                                    <div className="flex items-center gap-4 flex-wrap">
                                        <label htmlFor="quantity" className="text-sm font-medium text-neutral-700">Quantity</label>
                                        <Counter productId={productId} />
                                    </div>

                                    <div className="flex gap-3">
                                        <button
                                            onClick={cart[productId] ? () => router.push('/cart') : addToCartHandler}
                                            className="btn btn-primary btn-lg flex-1 justify-center"
                                            disabled={!product.inStock}
                                        >
                                            {cart[productId] ? (
                                                <>
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                    </svg>
                                                    View Cart
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                    </svg>
                                                    Add to Cart
                                                </>
                                            )}
                                        </button>

                                        <button
                                            className="btn btn-secondary btn-lg p-3"
                                            aria-label="Add to wishlist"
                                        >
                                            <Heart size={20} strokeWidth={2} aria-hidden="true" />
                                        </button>

                                        <button
                                            className="btn btn-secondary btn-lg p-3"
                                            aria-label="Share product"
                                        >
                                            <Share2 size={20} aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>

                                {/* Meta Info */}
                                <div className="pt-4 border-t border-neutral-200 space-y-3 text-sm text-neutral-600">
                                    <div className="flex items-center gap-2">
                                        <Tag size={16} className="text-neutral-400" aria-hidden="true" />
                                        <span>SKU: {product.id}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Truck size={16} className="text-neutral-400" aria-hidden="true" />
                                        <span>Ships within 1-2 business days</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Tabs */}
                    <div className="mt-16 lg:mt-20" role="tablist" aria-label="Product details">
                        <ProductDescription product={product} />
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {showLightbox && (
                <div
                    className="fixed inset-0 z-[500] bg-black/95 flex items-center justify-center p-4 animate-fade-in"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Product image gallery"
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors z-10"
                        aria-label="Close lightbox"
                    >
                        <X size={24} aria-hidden="true" />
                    </button>

                    <button
                        onClick={() => setLightboxIndex(prev => (prev - 1 + product.images.length) % product.images.length)}
                        className="absolute left-4 p-3 text-white/70 hover:text-white bg-white/10 rounded-full transition-colors hidden md:flex"
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={28} aria-hidden="true" />
                    </button>

                    <div className="relative max-w-5xl max-h-[85vh] w-full">
                        <Image
                            src={product.images[lightboxIndex]}
                            alt={`${product.name} - Image ${lightboxIndex + 1}`}
                            className="max-h-[85vh] w-auto mx-auto object-contain"
                            priority
                        />
                    </div>

                    <button
                        onClick={() => setLightboxIndex(prev => (prev + 1) % product.images.length)}
                        className="absolute right-4 p-3 text-white/70 hover:text-white bg-white/10 rounded-full transition-colors hidden md:flex"
                        aria-label="Next image"
                    >
                        <ChevronRight size={28} aria-hidden="true" />
                    </button>

                    {/* Thumbnails in lightbox */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 md:hidden">
                        {product.images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setLightboxIndex(index)}
                                className={`w-12 h-12 rounded-lg overflow-hidden border-2 ${
                                    index === lightboxIndex
                                        ? 'border-brand-500'
                                        : 'border-white/30 hover:border-white/50'
                                }`}
                                aria-label={`View image ${index + 1}`}
                                aria-current={index === lightboxIndex ? 'true' : 'false'}
                            >
                                <Image
                                    src={product.images[index]}
                                    alt=""
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}

export default ProductDetails