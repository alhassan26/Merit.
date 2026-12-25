'use client'
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"
import Image from "next/image"
import Loading from "@/components/Loading"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function StoreManageProducts() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const { data: session, status: authStatus } = useSession()
    const router = useRouter()

    const [loading, setLoading] = useState(true)
    const [products, setProducts] = useState([])
    const [storeId, setStoreId] = useState(null)

    const fetchProducts = async (storeIdToUse) => {
        if (!storeIdToUse) {
            setLoading(false)
            return
        }
        try {
            const res = await fetch(`/api/products?storeId=${storeIdToUse}`)
            const data = await res.json()
            console.log('Products API response:', data) // Debug
            if (data.success) {
                setProducts(data.data)
            } else {
                toast.error(data.error || 'Failed to fetch products')
            }
        } catch (error) {
            console.error('Fetch products error:', error)
            toast.error('Failed to fetch products')
        } finally {
            setLoading(false)
        }
    }

    const fetchStore = async () => {
        try {
            const res = await fetch('/api/stores')
            const data = await res.json()
            console.log('Stores API response:', data) // Debug
            if (data.success) {
                const store = data.data.find((s) => s.userId === session.user.id && s.status === 'approved')
                if (store) {
                    setStoreId(store.id)
                    console.log('Found store:', store.id, store.name) // Debug
                } else {
                    console.log('No approved store found for user:', session.user.id) // Debug
                    router.push('/create-store')
                }
            }
        } catch (error) {
            console.error('Failed to fetch store:', error)
            router.push('/create-store')
        }
    }

    const toggleStock = async (productId, currentStock) => {
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ inStock: !currentStock })
            })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to update product')
            setProducts(prev => prev.map(p => p.id === productId ? { ...p, inStock: !currentStock } : p))
            return 'Stock updated'
        } catch (error) {
            throw new Error(error.message || 'Failed to update stock')
        }
    }

    // Fetch store on auth
    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login')
        } else if (authStatus === 'authenticated') {
            fetchStore()
        }
    }, [authStatus])

    // Fetch products when storeId is available
    useEffect(() => {
        if (storeId) {
            fetchProducts(storeId)
        }
    }, [storeId])

    if (loading) return <Loading />

    return (
        <>
            <h1 className="text-2xl text-slate-500 mb-5">Manage <span className="text-slate-800 font-medium">Products</span></h1>
            {products.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                    <p>No products yet. <a href="/store/add-product" className="text-brand-600 hover:underline">Add your first product</a></p>
                </div>
            ) : (
                <table className="w-full max-w-4xl text-left ring ring-slate-200 rounded overflow-hidden text-sm">
                    <thead className="bg-slate-50 text-gray-700 uppercase tracking-wider">
                        <tr>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3 hidden md:table-cell">Description</th>
                            <th className="px-4 py-3 hidden md:table-cell">MRP</th>
                            <th className="px-4 py-3">Price</th>
                            <th className="px-4 py-3">Stock</th>
                            <th className="px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-700">
                        {products.map((product) => (
                            <tr key={product.id} className="border-t border-gray-200 hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <div className="flex gap-2 items-center">
                                        <Image width={40} height={40} className='p-1 shadow rounded cursor-pointer' src={product.images?.[0] || ''} alt={product.name} />
                                        {product.name}
                                    </div>
                                </td>
                                <td className="px-4 py-3 max-w-md text-slate-600 hidden md:table-cell truncate">{product.description}</td>
                                <td className="px-4 py-3 hidden md:table-cell">{currency} {product.mrp.toLocaleString()}</td>
                                <td className="px-4 py-3">{currency} {product.price.toLocaleString()}</td>
                                <td className="px-4 py-3">
                                    <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
                                        <input type="checkbox" className="sr-only peer" onChange={() => toast.promise(toggleStock(product.id, product.inStock), { loading: "Updating stock..." })} checked={product.inStock} />
                                        <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-200"></div>
                                        <span className="dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4"></span>
                                    </label>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <a href={`/store/manage-product/${product.id}`} className="text-brand-600 hover:underline text-sm">Edit</a>
                                        <button
                                            onClick={() => {
                                                if (confirm('Delete this product? This cannot be undone.')) {
                                                    toast.promise(
                                                        fetch(`/api/products/${product.id}`, { method: 'DELETE' }).then(r => r.json()).then(d => {
                                                            if (!d.success) throw new Error(d.error || 'Failed to delete')
                                                        }),
                                                        { loading: 'Deleting...', success: 'Product deleted', error: e => e.message }
                                                    ).then(() => {
                                                        // Refresh products list
                                                        fetchProducts(storeId)
                                                    })
                                                }
                                            }}
                                            className="text-red-600 hover:underline text-sm"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    )
}