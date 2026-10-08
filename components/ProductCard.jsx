'use client'
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/lib/features/cart/cartSlice'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const [isHovered, setIsHovered] = useState(false)
    const [isWishlisted, setIsWishlisted] = useState(false)
    const dispatch = useDispatch()

    // calculate the average rating of the product
    const rating = product.rating.length > 0
        ? Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length)
        : 0

    const discountPercent = product.mrp > product.price
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 0

    const handleAddToCart = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (!product.inStock) {
            toast.error('This product is out of stock')
            return
        }
        dispatch(addToCart({ productId: product.id }))
        toast.success(`${product.name} added to cart`)
    }

    return (
        <Link
            href={`/product/${product.id}`}
            className="group block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <article className="card card-elevated group overflow-hidden">
                {/* Product Image */}
                <div className="relative aspect-square bg-neutral-100 overflow-hidden">
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                    />

                    {/* Out of Stock Badge */}
                    {!product.inStock && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                            <span className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                                Out of Stock
                            </span>
                        </div>
                    )}

                    {/* Discount Badge */}
                    {discountPercent > 0 && (
                        <span className="absolute top-3 left-3 badge badge-error text-xs font-semibold px-2.5 py-1">
                            -{discountPercent}%
                        </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setIsWishlisted(!isWishlisted)
                        }}
                        className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-fast ${
                            isWishlisted
                                ? 'bg-error text-white shadow-md'
                                : 'bg-white/90 text-neutral-600 hover:bg-white hover:text-error hover:shadow-md'
                        }`}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                        aria-pressed={isWishlisted}
                    >
                        <Heart
                            size={18}
                            className={isWishlisted ? 'fill-current' : ''}
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </button>

                    {/* Quick View Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                        }}
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 p-2 bg-white/90 text-neutral-600 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-fast hover:bg-white hover:text-brand-600 hover:shadow-md"
                        aria-label="Quick view"
                    >
                        <Eye size={18} aria-hidden="true" />
                    </button>
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-3">
                    {/* Category */}
                    <p className="text-xs font-medium text-brand-600 uppercase tracking-wide">
                        {product.category}
                    </p>

                    {/* Product Name */}
                    <h3 className="font-medium text-neutral-900 line-clamp-2 group-hover:text-brand-600 transition-colors duration-fast leading-snug">
                        {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
                            {Array(5).fill('').map((_, index) => (
                                <Star
                                    key={index}
                                    size={12}
                                    className={`rating-star ${index < rating ? 'filled' : ''}`}
                                    fill={index < rating ? "#fbbf24" : "none"}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                            ))}
                        </div>
                        <span className="text-xs text-neutral-500">
                            ({product.rating.length})
                        </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-3">
                        <span className="price price-current">
                            {currency}{product.price.toLocaleString()}
                        </span>
                        {product.mrp > product.price && (
                            <span className="price price-original">
                                {currency}{product.mrp.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className={`btn btn-primary w-full justify-center mt-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-fast ${
                            !product.inStock ? 'opacity-50 cursor-not-allowed bg-gray-400' : ''
                        }`}
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <ShoppingCart size={16} aria-hidden="true" />
                        <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                    </button>
                </div>
            </article>
        </Link>
    )
}

export default ProductCard