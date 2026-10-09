'use client'
import { X } from "lucide-react"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { toast } from "react-hot-toast"
import { addAddress } from "@/lib/features/address/addressSlice"

const AddressModal = ({ setShowAddressModal }) => {
    const dispatch = useDispatch()
    const [address, setAddress] = useState({
        name: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: '',
        phone: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleAddressChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const result = await dispatch(addAddress(address)).unwrap()
            toast.success('Address saved!')
            setShowAddressModal(false)
            // Reset form
            setAddress({
                name: '',
                email: '',
                street: '',
                city: '',
                state: '',
                zip: '',
                country: '',
                phone: ''
            })
        } catch (error) {
            toast.error(error || 'Failed to save address')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="address-modal-title">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddressModal(false)} />

            <form onSubmit={handleSubmit} className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-scale-in">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 id="address-modal-title" className="heading-4 text-neutral-900">Add New Address</h2>
                        <button
                            type="button"
                            onClick={() => setShowAddressModal(false)}
                            className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label="Close modal"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="label">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={address.name}
                                onChange={handleAddressChange}
                                className="input"
                                placeholder="Enter your name"
                                required
                                autoComplete="name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="label">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={address.email}
                                onChange={handleAddressChange}
                                className="input"
                                placeholder="Email address"
                                required
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="label">Phone Number</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={address.phone}
                                onChange={handleAddressChange}
                                className="input"
                                placeholder="Phone number"
                                required
                                autoComplete="tel"
                            />
                        </div>

                        <div>
                            <label htmlFor="street" className="label">Street Address</label>
                            <input
                                id="street"
                                name="street"
                                type="text"
                                value={address.street}
                                onChange={handleAddressChange}
                                className="input"
                                placeholder="Street, building, apartment"
                                required
                                autoComplete="street-address"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="city" className="label">City</label>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    value={address.city}
                                    onChange={handleAddressChange}
                                    className="input"
                                    placeholder="City"
                                    required
                                    autoComplete="address-level2"
                                />
                            </div>
                            <div>
                                <label htmlFor="state" className="label">State</label>
                                <input
                                    id="state"
                                    name="state"
                                    type="text"
                                    value={address.state}
                                    onChange={handleAddressChange}
                                    className="input"
                                    placeholder="State"
                                    required
                                    autoComplete="address-level1"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="zip" className="label">ZIP Code</label>
                                <input
                                    id="zip"
                                    name="zip"
                                    type="text"
                                    value={address.zip}
                                    onChange={handleAddressChange}
                                    className="input"
                                    placeholder="ZIP code"
                                    required
                                    autoComplete="postal-code"
                                />
                            </div>
                            <div>
                                <label htmlFor="country" className="label">Country</label>
                                <input
                                    id="country"
                                    name="country"
                                    type="text"
                                    value={address.country}
                                    onChange={handleAddressChange}
                                    className="input"
                                    placeholder="Country"
                                    required
                                    autoComplete="country"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-primary btn-lg w-full justify-center mt-6 gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                <span>Saving...</span>
                            </>
                        ) : (
                            'Save Address'
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AddressModal