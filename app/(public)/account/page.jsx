'use client'
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { User, Mail, ShoppingBag, Store, Calendar } from "lucide-react"
import Loading from "@/components/Loading"
import PageTitle from "@/components/PageTitle"

export default function AccountPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [userStats, setUserStats] = useState({
        totalOrders: 0,
        hasStore: false
    })

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        } else if (status === 'authenticated') {
            fetchUserStats()
        }
    }, [status])

    const fetchUserStats = async () => {
        try {
            // Fetch user's orders
            const ordersRes = await fetch(`/api/orders?userId=${session.user.id}`)
            const ordersData = await ordersRes.json()

            // Check if user has a store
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

    if (status === 'loading' || loading) return <Loading />

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="container max-w-4xl mx-auto">
                <PageTitle heading="My Account" text="Manage your account settings and view your activity" />

                {/* Profile Section */}
                <div className="card p-6 md:p-8 mt-8">
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center">
                            {session?.user?.image ? (
                                <img
                                    src={session.user.image}
                                    alt={session.user.name || 'User'}
                                    className="w-20 h-20 rounded-full object-cover"
                                />
                            ) : (
                                <User size={40} className="text-brand-600" />
                            )}
                        </div>
                        <div>
                            <h2 className="text-2xl font-semibold text-neutral-900">{session?.user?.name || 'User'}</h2>
                            <p className="text-neutral-600 flex items-center gap-2 mt-1">
                                <Mail size={16} />
                                {session?.user?.email}
                            </p>
                            <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
                                <Calendar size={14} />
                                Member since {new Date().getFullYear()}
                            </p>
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
