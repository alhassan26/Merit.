'use client'
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { User, Mail, ShoppingBag, Store, Calendar, Pencil, Check, X, Crown } from "lucide-react"
import Loading from "@/components/Loading"
import PageTitle from "@/components/PageTitle"
import ImageUpload from "@/components/upload/ImageUpload"
import toast from "react-hot-toast"
import Link from "next/link"

export default function AccountPage() {
    const { data: session, status, update } = useSession()
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [userStats, setUserStats] = useState({
        totalOrders: 0,
        hasStore: false
    })

    // Editable profile state
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [name, setName] = useState("")
    const [profileFile, setProfileFile] = useState(null)
    const [imageUrl, setImageUrl] = useState("")

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        } else if (status === 'authenticated') {
            setName(session.user.name || "")
            fetchUserStats()
        }
    }, [status])

    const fetchUserStats = async () => {
        try {
            const ordersRes = await fetch(`/api/orders?userId=${session.user.id}`)
            const ordersData = await ordersRes.json()

            const storesRes = await fetch('/api/stores')
            const storesData = await storesRes.json()
            const hasStore = storesData.success && storesData.data.some(s => s.userId === session.user.id)

            setUserStats({
                totalOrders: ordersData.success ? ordersData.count : 0,
                hasStore
            })
        } catch (error) {
            console.error('Failed to fetch user stats:', error)
        } finally {
            setLoading(false)
        }
    }

    const startEditing = () => {
        setName(session.user.name || "")
        setImageUrl("")
        setProfileFile(null)
        setEditing(true)
    }

    const cancelEditing = () => {
        setEditing(false)
        setProfileFile(null)
        setImageUrl("")
    }

    const saveProfile = async () => {
        if (saving) return
        if (!name.trim()) {
            toast.error("Name cannot be empty")
            return
        }
        setSaving(true)
        try {
            const res = await fetch(`/api/users/${session.user.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    image: imageUrl || session.user.image || '',
                }),
            })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to update profile')
            await update()
            toast.success("Profile updated")
            setEditing(false)
            setProfileFile(null)
            setImageUrl("")
        } catch (error) {
            toast.error(error.message || 'Failed to update profile')
        } finally {
            setSaving(false)
        }
    }

    if (status === 'loading' || loading) return <Loading />

    const avatarSrc = profileFile
        ? URL.createObjectURL(profileFile)
        : session?.user?.image

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="container max-w-4xl mx-auto">
                <PageTitle heading="My Account" text="Manage your account settings and view your activity" />

                {/* Profile Section */}
                <div className="card p-6 md:p-8 mt-8">
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center overflow-hidden">
                            {avatarSrc ? (
                                <img
                                    src={avatarSrc}
                                    alt={session.user.name || 'User'}
                                    className="w-20 h-20 rounded-full object-cover"
                                />
                            ) : (
                                <User size={40} className="text-brand-600" />
                            )}
                        </div>
                        <div className="flex-1">
                            {editing ? (
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-sm text-neutral-600">Full Name</label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="input mt-1"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-neutral-600">Profile photo</label>
                                        <div className="flex flex-wrap items-center gap-3 mt-1">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => { setProfileFile(e.target.files?.[0] || null); setImageUrl("") }}
                                                className="text-sm"
                                            />
                                            <ImageUpload
                                                endpoint="profileImage"
                                                files={[profileFile]}
                                                onUploaded={(urls) => setImageUrl(urls[0])}
                                                label={imageUrl ? "Photo uploaded ✓" : "Upload photo"}
                                                disabled={!profileFile || !!imageUrl}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={saveProfile} disabled={saving} className="btn btn-primary btn-sm">
                                            <Check size={16} /> {saving ? 'Saving...' : 'Save'}
                                        </button>
                                        <button onClick={cancelEditing} disabled={saving} className="btn btn-secondary btn-sm">
                                            <X size={16} /> Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-semibold text-neutral-900">{session.user.name || 'User'}</h2>
                                        {session.user.isPlus && (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
                                                <Crown size={12} /> Plus
                                            </span>
                                        )}
                                        <button onClick={startEditing} className="p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg" aria-label="Edit profile">
                                            <Pencil size={16} />
                                        </button>
                                    </div>
                                    <p className="text-neutral-600 flex items-center gap-2 mt-1">
                                        <Mail size={16} />
                                        {session.user.email}
                                    </p>
                                    <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
                                        <Calendar size={14} />
                                        Member since {new Date().getFullYear()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="divider my-6" />

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-neutral-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center">
                                    <ShoppingBag size={20} className="text-brand-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600">Total Orders</p>
                                    <p className="text-2xl font-semibold text-neutral-900">{userStats.totalOrders}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-neutral-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center">
                                    <Store size={20} className="text-brand-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600">Seller Status</p>
                                    <p className="text-lg font-semibold text-neutral-900">
                                        {userStats.hasStore ? 'Active Seller' : 'Not a Seller'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Membership */}
                <div className="card p-6 md:p-8 mt-6">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${session.user.isPlus ? 'bg-amber-100' : 'bg-neutral-100'}`}>
                                <Crown size={20} className={session.user.isPlus ? 'text-amber-600' : 'text-neutral-400'} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-neutral-900">{session.user.isPlus ? 'Plus Member' : 'Normal account'}</h3>
                                <p className="text-sm text-neutral-600">
                                    {session.user.isPlus ? 'You get exclusive member coupons and benefits.' : 'Upgrade to Plus for exclusive member perks.'}
                                </p>
                            </div>
                        </div>
                        <Link href="/pricing" className="btn btn-primary btn-sm">
                            {session.user.isPlus ? 'Manage membership' : 'Upgrade to Plus'}
                        </Link>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <button
                        onClick={() => router.push('/orders')}
                        className="card p-6 hover:shadow-lg transition-shadow text-left"
                    >
                        <ShoppingBag size={24} className="text-brand-600 mb-3" />
                        <h3 className="text-lg font-semibold text-neutral-900 mb-1">My Orders</h3>
                        <p className="text-sm text-neutral-600">View and track your orders</p>
                    </button>

                    <button
                        onClick={() => router.push(userStats.hasStore ? '/store' : '/create-store')}
                        className="card p-6 hover:shadow-lg transition-shadow text-left"
                    >
                        <Store size={24} className="text-brand-600 mb-3" />
                        <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                            {userStats.hasStore ? 'Seller Dashboard' : 'Become a Seller'}
                        </h3>
                        <p className="text-sm text-neutral-600">
                            {userStats.hasStore ? 'Manage your store and products' : 'Start selling on Merit'}
                        </p>
                    </button>
                </div>

                {/* Account Information */}
                <div className="card p-6 md:p-8 mt-6">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4">Account Information</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-neutral-600">Full Name</label>
                            <p className="text-neutral-900 font-medium mt-1">{session?.user?.name || 'Not set'}</p>
                        </div>

                        <div>
                            <label className="text-sm text-neutral-600">Email Address</label>
                            <p className="text-neutral-900 font-medium mt-1">{session?.user?.email}</p>
                        </div>

                        <div>
                            <label className="text-sm text-neutral-600">Account ID</label>
                            <p className="text-neutral-900 font-mono text-sm mt-1">{session?.user?.id}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
