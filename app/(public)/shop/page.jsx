'use client'
import { Suspense, useState, useEffect } from "react"
import { MoveLeftIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/products/ProductCard"

function ShopContent() {
    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const router = useRouter()

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [categories, setCategories] = useState([])
    const [allCategories, setAllCategories] = useState([])

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true)
                let url = '/api/products?'

                if (search) {
                    // Use search API for text search
                    url = `/api/search?q=${encodeURIComponent(search)}`
                    if (category) url += `&category=${encodeURIComponent(category)}`
                } else if (category) {
                    url = `/api/products?category=${encodeURIComponent(category)}`
                }

                const response = await fetch(url)
                const data = await response.json()

                if (data.success) {
                    setProducts(data.data)

                    // Extract unique categories from current results
                    const uniqueCategories = [...new Set(data.data.map(p => p.category))]
                    setCategories(uniqueCategories)
                } else {
                    throw new Error(data.error)
                }
            } catch (err) {
                setError(err.message)
                console.error('Failed to fetch products:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [search, category])

    // Fetch all categories once for the filter (not affected by current category filter)
    useEffect(() => {
        async function fetchAllCategories() {
            try {
                const response = await fetch('/api/products?limit=0')
                const data = await response.json()
                if (data.success) {
                    const uniqueCategories = [...new Set(data.data.map(p => p.category))]
                    setAllCategories(uniqueCategories)
                }
            } catch (err) {
                console.error('Failed to fetch categories:', err)
            }
        }
        fetchAllCategories()
    }, [])

    const handleCategoryFilter = (cat) => {
        const params = new URLSearchParams()
        if (search) params.set('search', search)
        if (cat) params.set('category', cat)
        router.push(`/shop?${params.toString()}`)
    }

    return (
        <div className="min-h-[70vh] mx-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between my-6">
                    <h1
                        onClick={() => router.push('/shop')}
                        className="text-2xl text-slate-500 flex items-center gap-2 cursor-pointer"
                    >
                        {(search || category) && <MoveLeftIcon size={20} />}
                        All <span className="text-slate-700 font-medium">Products</span>
                        {search && <span className="text-sm text-gray-500">for "{search}"</span>}
                    </h1>
                </div>

                {/* Category Filters */}
                {allCategories.length > 0 && (
                    <div className="mb-6 flex gap-2 flex-wrap">
                        <button
                            onClick={() => handleCategoryFilter(null)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                !category
                                    ? 'bg-brand-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            All Categories
                        </button>
                        {allCategories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => handleCategoryFilter(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    category === cat
                                        ? 'bg-brand-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                        Error loading products: {error}
                    </div>
                )}

                {/* Products Grid */}
                {!loading && !error && (
                    <>
                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-32">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">No products found</p>
                                {(search || category) && (
                                    <button
                                        onClick={() => router.push('/shop')}
                                        className="mt-4 text-brand-600 hover:text-brand-700 font-medium"
                                    >
                                        View all products
                                    </button>
                                )}
                            </div>
                        )}
                    </>
                )}

                {/* Product Count */}
                {!loading && !error && products.length > 0 && (
                    <div className="text-center text-sm text-gray-500 mb-8">
                        Showing {products.length} {products.length === 1 ? 'product' : 'products'}
                    </div>
                )}
            </div>
        </div>
    )
}

export default function Shop() {
    return (
        <Suspense fallback={
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        }>
            <ShopContent />
        </Suspense>
    )
}