'use client'
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import ProductDetails from "@/components/ProductDetails"
import ProductDescription from "@/components/ProductDescription"

export default function Product() {
    const { productId } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true)
                const response = await fetch(`/api/products/${productId}`)
                const data = await response.json()

                if (data.success) {
                    setProduct(data.data)
                } else {
                    throw new Error(data.error)
                }
            } catch (err) {
                setError(err.message)
                console.error('Failed to fetch product:', err)
            } finally {
                setLoading(false)
            }
        }

        if (productId) {
            fetchProduct()
            window.scrollTo(0, 0)
        }
    }, [productId])

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 text-lg mb-4">Error: {error}</p>
                    <a href="/shop" className="text-brand-600 hover:text-brand-700 font-medium">
                        Back to Shop
                    </a>
                </div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600 text-lg mb-4">Product not found</p>
                    <a href="/shop" className="text-brand-600 hover:text-brand-700 font-medium">
                        Back to Shop
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="mx-6">
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="text-gray-600 text-sm mt-8 mb-5">
                    <a href="/" className="hover:text-brand-600">Home</a>
                    {' / '}
                    <a href="/shop" className="hover:text-brand-600">Products</a>
                    {' / '}
                    <span className="text-gray-900">{product.category}</span>
                </div>

                {/* Product Details */}
                <ProductDetails product={product} />

                {/* Description & Reviews */}
                <ProductDescription product={product} />
            </div>
        </div>
    )
}