'use client'
import { Plus, Pen, X, Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import AddressModal from './AddressModal'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { clearCart } from '@/lib/features/cart/cartSlice'
import { fetchAddresses } from '@/lib/features/address/addressSlice'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

const OrderSummary = ({ totalPrice, items }) => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    const router = useRouter()
    const dispatch = useDispatch()
    const { data: session } = useSession()

    const addressList = useSelector(state => state.address.list)
    const addressLoading = useSelector(state => state.address.loading)

    const [paymentMethod, setPaymentMethod] = useState('COD')
    const [selectedAddress, setSelectedAddress] = useState(null)
    const [showAddressModal, setShowAddressModal] = useState(false)
    const [couponCodeInput, setCouponCodeInput] = useState('')
    const [coupon, setCoupon] = useState(null)
    const [isPlacingOrder, setIsPlacingOrder] = useState(false)

    // Fetch addresses on mount
    React.useEffect(() => {
        if (session?.user) {
            dispatch(fetchAddresses())
        }
    }, [dispatch, session])

    const handleCouponCode = async (event) => {
        event.preventDefault()
        // Simulate coupon validation
        const validCoupons = {
            'MERIT20': { code: 'MERIT20', description: '20% Off for New Users', discount: 20 },
            'MERIT10': { code: 'MERIT10', description: '10% Off', discount: 10 },
            'WELCOME': { code: 'WELCOME', description: 'Welcome Discount', discount: 15 },
        }

        const code = couponCodeInput.trim().toUpperCase()
        if (validCoupons[code]) {
            setCoupon(validCoupons[code])
            toast.success('Coupon applied!')
        } else {
            toast.error('Invalid coupon code')
        }
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault()
        if (!selectedAddress && addressList.length > 0) {
            toast.error('Please select a delivery address')
            return
        }
        if (!session?.user) {
            toast.error('Please sign in to place an order')
            router.push('/login')
            return
        }

        setIsPlacingOrder(true)
        try {
            // Prepare order items
            const orderItems = items.map(item => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price
            }))

            // Calculate totals
            const subtotal = totalPrice
            const shipping = 0
            const discount = coupon ? (coupon.discount / 100 * subtotal) : 0
            const grandTotal = subtotal + shipping - discount

            // Get storeId from first item (all items should be from same store)
            const storeId = items[0]?.storeId
            if (!storeId) {
                throw new Error('Unable to determine store. Please try again.')
            }

            // Prepare coupon data
            const couponData = coupon ? {
                code: coupon.code,
                discount: coupon.discount,
                description: coupon.description
            } : {}

            // Call API to create order
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    total: grandTotal,
                    userId: session.user.id,
                    storeId,
                    addressId: selectedAddress.id,
                    isPaid: paymentMethod !== 'COD',
                    paymentMethod,
                    isCouponUsed: !!coupon,
                    coupon: couponData,
                    orderItems
                })
            })

            const data = await res.json()

            if (!data.success) {
                throw new Error(data.error || 'Failed to place order')
            }

            // Clear cart on success
            dispatch(clearCart())
            toast.success('Order placed successfully!')
            router.push('/orders')
        } catch (error) {
            console.error('Order placement error:', error)
            toast.error(error.message || 'Failed to place order')
        } finally {
            setIsPlacingOrder(false)
        }
    }

    const subtotal = totalPrice
    const shipping = 0
    const discount = coupon ? (coupon.discount / 100 * subtotal) : 0
    const grandTotal = subtotal + shipping - discount

    return (
        <aside className="card p-6 md:p-8 sticky top-24 lg:top-28 space-y-6 animate-slide-up">
            <h2 className="heading-5 text-neutral-900">Order Summary</h2>

            {/* Payment Method */}
            <fieldset className="space-y-3">
                <legend className="label">Payment Method</legend>
                <div className="space-y-2">
                    {['COD', 'CARD', 'UPI'].map((method) => (
                        <label
                            key={method}
                            className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all duration-fast cursor-pointer ${
                                paymentMethod === method
                                    ? 'border-brand-500 bg-brand-50'
                                    : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                        >
                            <input
                                type="radio"
                                name="payment"
                                value={method}
                                checked={paymentMethod === method}
                                onChange={() => setPaymentMethod(method)}
                                className="sr-only"
                            />
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-fast ${
                                paymentMethod === method
                                    ? 'border-brand-500 bg-brand-500'
                                    : 'border-neutral-300'
                            }`}>
                                {paymentMethod === method && <Check size={10} className="text-white" aria-hidden="true" />}
                            </div>
                            <span className="font-medium text-neutral-900">{method === 'COD' ? 'Cash on Delivery' : method === 'CARD' ? 'Credit/Debit Card' : 'UPI'}</span>
                            {method === 'COD' && <span className="badge badge-success text-xs ml-auto">No extra fee</span>}
                        </label>
                    ))}
                </div>
            </fieldset>

            {/* Delivery Address */}
            <fieldset className="space-y-3 pt-4 border-t border-neutral-200">
                <legend className="label">Delivery Address</legend>
                {selectedAddress ? (
                    <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="font-medium text-neutral-900">{selectedAddress.name}</p>
                                <p className="text-sm text-neutral-600 mt-1">
                                    {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}, {selectedAddress.country}
                                </p>
                                <p className="text-sm text-neutral-600 mt-1">{selectedAddress.phone}</p>
                            </div>
                            <button
                                onClick={() => setSelectedAddress(null)}
                                className="p-1.5 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 rounded-lg transition-colors flex-shrink-0"
                                aria-label="Change address"
                            >
                                <Pen size={18} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {addressList.length > 0 && (
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Select saved address</label>
                                <select
                                    className="input"
                                    onChange={(e) => {
                                        const addressId = e.target.value
                                        const address = addressList.find(a => a.id === addressId)
                                        setSelectedAddress(address)
                                    }}
                                    defaultValue=""
                                >
                                    <option value="">Choose an address...</option>
                                    {addressList.map((address) => (
                                        <option key={address.id} value={address.id}>
                                            {address.name} - {address.city}, {address.state} {address.zip}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={() => setShowAddressModal(true)}
                            className="btn btn-secondary btn-sm w-full justify-center gap-2"
                        >
                            <Plus size={16} aria-hidden="true" />
                            <span>Add New Address</span>
                        </button>
                    </div>
                )}
            </fieldset>

            {/* Price Breakdown */}
            <div className="pt-4 border-t border-neutral-200 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-600">Subtotal ({items.length} item{items.length !== 1 ? 's' : ''})</span>
                    <span className="font-medium text-neutral-900 price">{currency}{subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-neutral-600">Shipping</span>
                    <span className="font-medium text-success">Free</span>
                </div>

                {coupon && (
                    <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">Discount ({coupon.code})</span>
                        <span className="font-medium text-success">-{currency}{discount.toFixed(2)}</span>
                    </div>
                )}

                <div className="flex justify-between pt-3 border-t border-neutral-200">
                    <span className="text-base font-semibold text-neutral-900">Total</span>
                    <span className="text-xl font-bold text-neutral-900 price">{currency}{grandTotal.toFixed(2)}</span>
                </div>

                {!coupon && (
                    <form onSubmit={e => toast.promise(handleCouponCode(e), { loading: 'Checking coupon...' })} className="flex gap-2 mt-4">
                        <label htmlFor="coupon-code" className="sr-only">Coupon code</label>
                        <input
                            id="coupon-code"
                            type="text"
                            placeholder="Coupon code"
                            value={couponCodeInput}
                            onChange={(e) => setCouponCodeInput(e.target.value)}
                            className="input flex-1 bg-neutral-50 border-neutral-200 focus:border-brand-500 focus:ring-brand-100 text-sm"
                            autoComplete="off"
                        />
                        <button type="submit" className="btn btn-secondary btn-sm whitespace-nowrap">Apply</button>
                    </form>
                )}

                {coupon && (
                    <div className="flex items-center justify-between gap-2 p-3 bg-success-muted rounded-lg text-sm">
                        <div className="flex items-center gap-2 text-success">
                            <Check size={14} aria-hidden="true" />
                            <span>Code: <strong>{coupon.code}</strong></span>
                            <span>{coupon.description}</span>
                        </div>
                        <button
                            onClick={() => setCoupon(null)}
                            className="p-1 text-neutral-400 hover:text-error hover:bg-neutral-200 rounded transition-colors"
                            aria-label="Remove coupon"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                )}
            </div>

            {/* Place Order Button */}
            <button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="btn btn-primary btn-lg w-full justify-center gap-2"
            >
                {isPlacingOrder ? (
                    <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Placing Order...</span>
                    </>
                ) : (
                    <>
                        <span>Place Order</span>
                        <span className="text-sm font-normal text-white/80">({currency}{grandTotal.toFixed(2)})</span>
                    </>
                )}
            </button>

            {/* Security Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-neutral-200 text-xs text-neutral-500">
                <span className="flex items-center gap-1.5"><ShieldCheck className="text-brand-600" size={12} aria-hidden="true" /> Secure checkout</span>
                <span className="flex items-center gap-1.5"><Truck className="text-brand-600" size={12} aria-hidden="true" /> Free shipping</span>
                <span className="flex items-center gap-1.5"><RotateCcw className="text-brand-600" size={12} aria-hidden="true" /> Easy returns</span>
            </div>

            {showAddressModal && <AddressModal setShowAddressModal={setShowAddressModal} />}
        </aside>
    )
}

export default OrderSummary