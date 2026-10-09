'use client'
import Counter from "@/components/Counter"
import OrderSummary from "@/components/OrderSummary"
import PageTitle from "@/components/PageTitle"
import { deleteItemFromCart } from "@/lib/features/cart/cartSlice"
import { fetchAddresses } from "@/lib/features/address/addressSlice"
import { Trash2, ArrowLeft } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import Link from "next/link"
import { useSession } from "next-auth/react"

export default function Cart() {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    const { cartItems } = useSelector(state => state.cart)
    const products = useSelector(state => state.product.list)
    const { data: session } = useSession()

    const dispatch = useDispatch()

    const [cartArray, setCartArray] = useState([])
    const [totalPrice, setTotalPrice] = useState(0)

    // Fetch addresses on mount
    useEffect(() => {
        if (session?.user) {
            dispatch(fetchAddresses())
        }
    }, [dispatch, session])

    const createCartArray = () => {
        setTotalPrice(0)
        const cartArray = []
        for (const [key, value] of Object.entries(cartItems)) {
            const product = products.find(product => product.id === key)
            if (product) {
                cartArray.push({
                    ...product,
                    quantity: value,
                })
                setTotalPrice(prev => prev + product.price * value)
            }
        }
        setCartArray(cartArray)
    }

    const handleDeleteItemFromCart = (productId) => {
        dispatch(deleteItemFromCart({ productId }))
    }

    useEffect(() => {
        if (products.length > 0) {
            createCartArray()
        }
    }, [cartItems, products])

    return cartArray.length > 0 ? (
        <div className="min-h-screen mx-6 text-neutral-800 py-8 md:py-12">
            <div className="container">
                {/* Title */}
                <PageTitle heading="Shopping Cart" text={`${cartArray.length} item${cartArray.length !== 1 ? 's' : ''} in your cart`} linkText="Continue Shopping" path="/shop" />

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-7">
                        <div className="card overflow-hidden">
                            {/* Table Header */}
                            <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 bg-neutral-50 border-b border-neutral-200 text-sm font-medium text-neutral-500">
                                <div className="col-span-5">Product</div>
                                <div className="col-span-2 text-center">Quantity</div>
                                <div className="col-span-2 text-center">Price</div>
                                <div className="col-span-2 text-center">Total</div>
                                <div className="col-span-1 text-center">Actions</div>
                            </div>

                            {/* Cart Items */}
                            <div className="divide-y divide-neutral-200">
                                {cartArray.map((item, index) => (
                                    <div key={item.id} className="grid lg:grid-cols-12 gap-4 px-6 py-6 items-center">
                                        {/* Product Info */}
                                        <div className="lg:col-span-5 flex gap-4 min-w-0">
                                            <Link href={`/product/${item.id}`} className="flex-shrink-0 w-20 h-20 rounded-xl bg-neutral-100 overflow-hidden relative" aria-label={item.name}>
                                                <Image
                                                    src={item.images[0]}
                                                    alt=""
                                                    fill
                                                    className="object-cover"
                                                    sizes="80px"
                                                />
                                            </Link>
                                            <div className="flex-1 min-w-0">
                                                <Link href={`/product/${item.id}`} className="font-medium text-neutral-900 hover:text-brand-600 transition-colors line-clamp-1 block">
                                                    {item.name}
                                                </Link>
                                                <p className="text-sm text-neutral-500 mt-1 capitalize">{item.category}</p>
                                                <p className="text-sm font-medium text-neutral-700 mt-2 price price-current">
                                                    {currency}{item.price.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Quantity */}
                                        <div className="lg:col-span-2 flex justify-center">
                                            <Counter productId={item.id} />
                                        </div>

                                        {/* Unit Price */}
                                        <div className="lg:col-span-2 text-center text-sm text-neutral-600">
                                            {currency}{item.price.toLocaleString()}
                                        </div>

                                        {/* Line Total */}
                                        <div className="lg:col-span-2 text-center font-semibold text-neutral-900 price price-current">
                                            {currency}{(item.price * item.quantity).toLocaleString()}
                                        </div>

                                        {/* Remove */}
                                        <div className="lg:col-span-1 text-center">
                                            <button
                                                onClick={() => handleDeleteItemFromCart(item.id)}
                                                className="p-2 text-neutral-400 hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                                                aria-label={`Remove ${item.name} from cart`}
                                            >
                                                <Trash2 size={20} aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mobile Cart Items */}
                        <div className="lg:hidden space-y-4 mt-4">
                            {cartArray.map((item, index) => (
                                <article key={item.id} className="card p-4">
                                    <div className="flex gap-4">
                                        <Link href={`/product/${item.id}`} className="flex-shrink-0 w-16 h-16 rounded-lg bg-neutral-100 overflow-hidden relative" aria-label={item.name}>
                                            <Image src={item.images[0]} alt="" fill className="object-cover" sizes="64px" />
                                        </Link>
                                        <div className="flex-1 min-w-0">
                                            <Link href={`/product/${item.id}`} className="font-medium text-neutral-900 hover:text-brand-600 transition-colors line-clamp-1 block">
                                                {item.name}
                                            </Link>
                                            <p className="text-sm text-neutral-500 mt-1 capitalize">{item.category}</p>
                                            <div className="flex items-center justify-between mt-3">
                                                <Counter productId={item.id} />
                                                <div className="text-right">
                                                    <p className="font-semibold text-neutral-900 price price-current">{currency}{(item.price * item.quantity).toLocaleString()}</p>
                                                    <p className="text-xs text-neutral-500">{currency}{item.price.toLocaleString()} each</p>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteItemFromCart(item.id)}
                                            className="p-2 text-neutral-400 hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                                            aria-label={`Remove ${item.name} from cart`}
                                        >
                                            <Trash2 size={20} aria-hidden="true" />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-5">
                        <OrderSummary totalPrice={totalPrice} items={cartArray} />
                    </div>
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[60vh] mx-6 flex items-center justify-center text-neutral-400 px-4">
            <div className="text-center max-w-md">
                <div className="mx-auto w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-12 h-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
                <h1 className="heading-3 text-neutral-900 mb-3">Your cart is empty</h1>
                <p className="text-neutral-500 mb-6">Looks like you haven't added any products yet.</p>
                <Link href="/shop" className="btn btn-primary btn-lg inline-flex items-center gap-2">
                    <ArrowLeft size={18} aria-hidden="true" />
                    <span>Continue Shopping</span>
                </Link>
            </div>
        </div>
    )
}