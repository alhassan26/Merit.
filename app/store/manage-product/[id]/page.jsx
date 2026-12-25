'use client'
import { assets } from "@/assets/assets"
import Image from "next/image"
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"
import ImageUpload from "@/components/upload/ImageUpload"
import Loading from "@/components/Loading"
import { useSession } from "next-auth/react"
import { useRouter, useParams } from "next/navigation"

export default function StoreEditProduct() {
    const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Beauty & Health', 'Toys & Games', 'Sports & Outdoors', 'Books & Media', 'Food & Drink', 'Hobbies & Crafts', 'Others']

    const { data: session, status: authStatus } = useSession()
    const router = useRouter()
    const params = useParams()

    const [store, setStore] = useState(null)
    const [pageLoading, setPageLoading] = useState(true)
    const [images, setImages] = useState({ 1: null, 2: null, 3: null, 4: null })
    const [imageUrls, setImageUrls] = useState([])
    const [productInfo, setProductInfo] = useState({
        name: "",
        description: "",
        mrp: 0,
        price: 0,
        category: "",
    })
    const [loading, setLoading] = useState(false)
    const [productId, setProductId] = useState(null)

    const onChangeHandler = (e) => {
        setProductInfo({ ...productInfo, [e.target.name]: e.target.value })
    }

    const fetchUserStore = async () => {
        try {
            const res = await fetch('/api/stores')
            const data = await res.json()
            const myStore = data.success && data.data.find((s) => s.userId === session.user.id && s.status === 'approved')
            if (!myStore) {
                toast.error('You need an approved store to edit products')
                router.push('/create-store')
                return
            }
            setStore(myStore)
        } catch (error) {
            toast.error('Failed to fetch your store')
        } finally {
            setPageLoading(false)
        }
    }

    const fetchProduct = async () => {
        if (!params.id) return
        setProductId(params.id)
        try {
            const res = await fetch(`/api/products/${params.id}`)
            const data = await res.json()
            if (data.success) {
                const product = data.data
                setProductInfo({
                    name: product.name,
                    description: product.description,
                    mrp: product.mrp,
                    price: product.price,
                    category: product.category,
                })
                setImageUrls(product.images || [])
            } else {
                toast.error('Product not found')
                router.push('/store/manage-product')
            }
        } catch (error) {
            toast.error('Failed to load product')
            router.push('/store/manage-product')
        }
    }

    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login')
        } else if (authStatus === 'authenticated') {
            fetchUserStore().then(() => fetchProduct())
        }
    }, [authStatus])

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        if (loading) return
        if (!store || store.status !== 'approved') {
            toast.error('Your store must be approved to edit products')
            return
        }
        if (imageUrls.length === 0) throw new Error('Please upload at least one product image first')
        setLoading(true)
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: productInfo.name,
                    description: productInfo.description,
                    mrp: parseFloat(productInfo.mrp),
                    price: parseFloat(productInfo.price),
                    images: imageUrls,
                    category: productInfo.category,
                    inStock: true
                })
            })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to update product')
            toast.success('Product updated successfully')
            router.push('/store/manage-product')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this product? This cannot be undone.')) return
        try {
            const res = await fetch(`/api/products/${productId}`, { method: 'DELETE' })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to delete product')
            toast.success('Product deleted')
            router.push('/store/manage-product')
        } catch (error) {
            toast.error(error.message || 'Failed to delete product')
        }
    }

    if (pageLoading) return <Loading />

    return (
        <form onSubmit={e => toast.promise(onSubmitHandler(e), { loading: "Updating Product...", success: "Product updated successfully", error: e => e.message })} className="text-slate-500 mb-28">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl">Edit <span className="text-slate-800 font-medium">Product</span></h1>
                <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading}
                    className="btn btn-error btn-sm"
                >
                    Delete Product
                </button>
            </div>

            <p className="mt-7">Product Images</p>

            <div htmlFor="" className="flex gap-3 mt-4">
                {Object.keys(images).map((key) => (
                    <label key={key} htmlFor={`images${key}`}>
                        <Image width={300} height={300} className='h-15 w-auto border border-slate-200 rounded cursor-pointer' src={images[key] ? URL.createObjectURL(images[key]) : (imageUrls[key - 1] || assets.upload_area)} alt="" />
                        <input type="file" accept='image/*' id={`images${key}`} onChange={e => setImages({ ...images, [key]: e.target.files[0] })} hidden />
                    </label>
                ))}
            </div>

            <div className="mt-4">
                <ImageUpload
                    endpoint="productImage"
                    files={Object.values(images)}
                    onUploaded={(urls) => setImageUrls(prev => [...prev, ...urls])}
                    label={imageUrls.length > 0 ? `${imageUrls.length} Image(s) Uploaded ✓` : "Upload Images"}
                    disabled={!Object.values(images).some(Boolean) || imageUrls.length >= 4}
                />
            </div>

            <label htmlFor="" className="flex flex-col gap-2 my-6 ">
                Name
                <input type="text" name="name" onChange={onChangeHandler} value={productInfo.name} placeholder="Enter product name" className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded" required />
            </label>

            <label htmlFor="" className="flex flex-col gap-2 my-6 ">
                Description
                <textarea name="description" onChange={onChangeHandler} value={productInfo.description} placeholder="Enter product description" rows={5} className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded resize-none" required />
            </label>

            <div className="flex gap-5">
                <label htmlFor="" className="flex flex-col gap-2 ">
                    Actual Price ($)
                    <input type="number" name="mrp" onChange={onChangeHandler} value={productInfo.mrp} placeholder="0" rows={5} className="w-full max-w-45 p-2 px-4 outline-none border border-slate-200 rounded resize-none" required />
                </label>
                <label htmlFor="" className="flex flex-col gap-2 ">
                    Offer Price ($)
                    <input type="number" name="price" onChange={onChangeHandler} value={productInfo.price} placeholder="0" rows={5} className="w-full max-w-45 p-2 px-4 outline-none border border-slate-200 rounded resize-none" required />
                </label>
            </div>

            <select onChange={e => setProductInfo({ ...productInfo, category: e.target.value })} value={productInfo.category} className="w-full max-w-sm p-2 px-4 my-6 outline-none border border-slate-200 rounded" required>
                <option value="">Select a category</option>
                {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>

            <br />

            <button disabled={loading} className="bg-slate-800 text-white px-6 mt-7 py-2 hover:bg-slate-900 rounded transition disabled:opacity-50">Update Product</button>
        </form>
    )
}