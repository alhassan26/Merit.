'use client'
import { useEffect, useState, useCallback } from "react"
import { format } from "date-fns"
import toast from "react-hot-toast"
import { DeleteIcon, RefreshCw, Globe, UserCheck, Crown } from "lucide-react"
import Loading from "@/components/Loading"

const emptyCoupon = () => ({
    code: '',
    description: '',
    discount: '',
    forNewUser: false,
    forMember: false,
    isPublic: false,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
})

export default function AdminCoupons() {

    const [coupons, setCoupons] = useState([])
    const [loading, setLoading] = useState(true)
    const [newCoupon, setNewCoupon] = useState(emptyCoupon())
    const [codeSuggestion, setCodeSuggestion] = useState('')

    const fetchCoupons = useCallback(async () => {
        try {
            const res = await fetch('/api/admin/coupons')
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to fetch coupons')
            setCoupons(data.data)
        } catch (error) {
            toast.error(error.message || 'Failed to fetch coupons')
        } finally {
            setLoading(false)
        }
    }, [])

    // Generate a unique coupon code suggestion
    const generateCode = useCallback(() => {
        const adjectives = ['SUPER', 'MEGA', 'ULTRA', 'BIG', 'GREAT', 'BEST', 'TOP', 'HOT', 'NEW', 'FRESH']
        const nouns = ['SALE', 'DEAL', 'OFFER', 'DISCOUNT', 'SAVE', 'VALUE', 'BONUS', 'GIFT', 'SPECIAL', 'VIP']
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
        const noun = nouns[Math.floor(Math.random() * nouns.length)]
        const num = Math.floor(Math.random() * 900) + 100
        const suggestion = `${adj}${noun}${num}`
        setCodeSuggestion(suggestion)
        setNewCoupon(prev => ({ ...prev, code: suggestion }))
    }, [])

    // Check if code exists in current list
    const isCodeUnique = (code) => {
        const normalized = String(code).trim().toUpperCase()
        return !coupons.some(c => c.code === normalized)
    }

    const handleAddCoupon = async (e) => {
        e.preventDefault()
        const normalizedCode = String(newCoupon.code).trim().toUpperCase()
        
        // Check uniqueness locally first for better UX
        if (!isCodeUnique(normalizedCode)) {
            throw new Error(`Coupon code "${normalizedCode}" already exists. Click "Generate" for a unique code.`)
        }

        const res = await fetch('/api/admin/coupons', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...newCoupon, code: normalizedCode }),
        })
        const data = await res.json()
        if (!data.success) {
            // Handle 409 with specific message
            if (res.status === 409) {
                throw new Error(data.error || `Coupon code "${normalizedCode}" already exists.`)
            }
            throw new Error(data.error || 'Failed to add coupon')
        }
        setNewCoupon(emptyCoupon())
        setCodeSuggestion('')
        await fetchCoupons()
        return 'Coupon added successfully'
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setNewCoupon({ ...newCoupon, [name]: type === 'checkbox' ? checked : value })
    }

    const deleteCoupon = async (code) => {
        const res = await fetch(`/api/admin/coupons/${encodeURIComponent(code)}`, { method: 'DELETE' })
        const data = await res.json()
        if (!data.success) throw new Error(data.error || 'Failed to delete coupon')
        setCoupons((prev) => prev.filter((c) => c.code !== code))
        return 'Coupon deleted'
    }

    useEffect(() => {
        fetchCoupons();
    }, [fetchCoupons])

    if (loading) return <Loading />

    return (
        <div className="text-slate-500 mb-40">

            {/* Add Coupon */}
            <form onSubmit={(e) => toast.promise(handleAddCoupon(e), { loading: "Adding coupon...", success: (m) => m, error: (e) => e.message })} className="max-w-sm text-sm">
                <h2 className="text-2xl">Add <span className="text-slate-800 font-medium">Coupons</span></h2>
                
                {/* Coupon Code with Generate Button */}
                <div className="mt-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Coupon Code</label>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            placeholder="Coupon Code (or click Generate)" 
                            className="flex-1 mt-0 p-2 border border-slate-200 outline-slate-400 rounded-md"
                            name="code" 
                            value={newCoupon.code} 
                            onChange={handleChange} 
                            required
                            style={{ textTransform: 'uppercase' }}
                        />
                        <button 
                            type="button" 
                            onClick={generateCode}
                            className="px-3 py-2 bg-brand-100 text-brand-700 rounded-md hover:bg-brand-200 transition text-sm font-medium whitespace-nowrap flex items-center gap-1"
                            title="Generate a unique coupon code"
                        >
                            <RefreshCw size={14} /> Generate
                        </button>
                    </div>
                    {codeSuggestion && newCoupon.code === codeSuggestion && (
                        <p className="text-xs text-green-600 mt-1">Unique code generated ✓</p>
                    )}
                    {!isCodeUnique(newCoupon.code) && newCoupon.code && (
                        <p className="text-xs text-red-600 mt-1">⚠ This code already exists</p>
                    )}
                </div>

                <div className="flex gap-2 max-sm:flex-col mt-2">
                    <input type="number" placeholder="Coupon Discount (%)" min={1} max={100} className="w-full mt-2 p-2 border border-slate-200 outline-slate-400 rounded-md"
                        name="discount" value={newCoupon.discount} onChange={handleChange} required
                    />
                </div>
                <input type="text" placeholder="Coupon Description" className="w-full mt-2 p-2 border border-slate-200 outline-slate-400 rounded-md"
                    name="description" value={newCoupon.description} onChange={handleChange} required
                />

                <label>
                    <p className="mt-3">Coupon Expiry Date</p>
                    <input type="date" placeholder="Coupon Expires At" className="w-full mt-1 p-2 border border-slate-200 outline-slate-400 rounded-md"
                        name="expiresAt" value={newCoupon.expiresAt} onChange={handleChange} required
                    />
                </label>

                <div className="mt-5">
                    <p className="text-sm font-medium text-slate-700 mb-3">Audience</p>
                    <div className="space-y-3">
                        {/* All Users - default */}
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" className="sr-only peer"
                                name="audience" value="all"
                                checked={!newCoupon.forNewUser && !newCoupon.forMember}
                                onChange={(e) => setNewCoupon({ ...newCoupon, forNewUser: false, forMember: false })}
                            />
                            <div className="relative flex items-center justify-center w-5 h-5 border-2 border-slate-300 rounded-full peer peer-checked:border-brand-600 peer-checked:bg-brand-600 transition-colors duration-200">
                                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></span>
                            </div>
                            <span className="text-slate-700">All Users</span>
                        </label>

                        {/* New Users Only */}
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" className="sr-only peer"
                                name="audience" value="new"
                                checked={newCoupon.forNewUser && !newCoupon.forMember}
                                onChange={(e) => setNewCoupon({ ...newCoupon, forNewUser: true, forMember: false })}
                            />
                            <div className="relative flex items-center justify-center w-5 h-5 border-2 border-slate-300 rounded-full peer peer-checked:border-brand-600 peer-checked:bg-brand-600 transition-colors duration-200">
                                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></span>
                            </div>
                            <span className="text-slate-700 flex items-center gap-2">
                                <UserCheck size={14} className="text-blue-600" />
                                New Users Only
                            </span>
                        </label>

                        {/* Plus Members Only */}
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" className="sr-only peer"
                                name="audience" value="member"
                                checked={newCoupon.forMember && !newCoupon.forNewUser}
                                onChange={(e) => setNewCoupon({ ...newCoupon, forMember: true, forNewUser: false })}
                            />
                            <div className="relative flex items-center justify-center w-5 h-5 border-2 border-slate-300 rounded-full peer peer-checked:border-brand-600 peer-checked:bg-brand-600 transition-colors duration-200">
                                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></span>
                            </div>
                            <span className="text-slate-700 flex items-center gap-2">
                                <Crown size={14} className="text-amber-600" />
                                Plus Members Only
                            </span>
                        </label>
                    </div>

                    <div className="flex gap-2 mt-3">
                        <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
                            <input type="checkbox" className="sr-only peer"
                                name="isPublic" checked={newCoupon.isPublic}
                                onChange={(e) => setNewCoupon({ ...newCoupon, isPublic: e.target.checked })}
                            />
                            <div className="w-11 h-6 bg-slate-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-200"></div>
                            <span className="dot absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
                        </label>
                        <p className="flex items-center gap-2">
                            <Globe size={14} className="text-slate-500" /> Public (shows on home banner)
                        </p>
                    </div>
                </div>
                <button className="mt-4 p-2 px-10 rounded bg-slate-700 text-white active:scale-95 transition w-full">Add Coupon</button>
            </form>

            {/* List Coupons */}
            <div className="mt-14">
                <h2 className="text-2xl">List <span className="text-slate-800 font-medium">Coupons</span></h2>
                <div className="overflow-x-auto mt-4 rounded-lg border border-slate-200 max-w-5xl">
                    <table className="min-w-full bg-white text-sm">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Code</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Description</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Discount</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Expires At</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Public</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">New User</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Member</th>
                                <th className="py-3 px-4 text-left font-semibold text-slate-600">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {coupons.map((coupon) => (
                                <tr key={coupon.code} className="hover:bg-slate-50">
                                    <td className="py-3 px-4 font-medium text-slate-800">{coupon.code}</td>
                                    <td className="py-3 px-4 text-slate-800">{coupon.description}</td>
                                    <td className="py-3 px-4 text-slate-800">{coupon.discount}%</td>
                                    <td className="py-3 px-4 text-slate-800">{format(new Date(coupon.expiresAt), 'yyyy-MM-dd')}</td>
                                    <td className="py-3 px-4 text-center">
                                        {coupon.isPublic ? (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                                                <Globe size={10} /> Yes
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-slate-100 text-slate-500 rounded-full">
                                                <Globe size={10} /> No
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        {coupon.forNewUser ? (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                                                <UserCheck size={10} /> Yes
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-slate-100 text-slate-500 rounded-full">No</span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        {coupon.forMember ? (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">
                                                <Crown size={10} /> Yes
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium bg-slate-100 text-slate-500 rounded-full">No</span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4 text-slate-800">
                                        <DeleteIcon onClick={() => toast.promise(deleteCoupon(coupon.code), { loading: "Deleting coupon...", success: (m) => m, error: (e) => e.message })} className="w-5 h-5 text-red-500 hover:text-red-800 cursor-pointer" />
                                    </td>
                                </tr>
                            ))}
                            {coupons.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="py-6 text-center text-slate-400">No coupons yet. Create your first coupon above.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}