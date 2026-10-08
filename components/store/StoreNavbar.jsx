'use client'
import Link from "next/link"
import { Menu, LogOut, User, Bell, Settings, HomeIcon, SquarePlus, SquarePen, LayoutList } from "lucide-react"
import { useState } from "react"
import { signOut } from "next-auth/react"
import Logo from "@/components/Logo"

const StoreNavbar = ({ storeInfo }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-[200] bg-white border-b border-neutral-200">
            <div className="container">
                <div className="flex items-center justify-between h-16">
                    {/* Logo & Brand */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label="Open menu"
                        >
                            <Menu size={20} aria-hidden="true" />
                        </button>
                        <Logo size="lg" showTagline className="hidden lg:inline-flex" />
                        <span className="hidden lg:inline-block px-3 py-1 text-xs font-semibold text-brand-700 bg-brand-100 rounded-full">
                            Seller Dashboard
                        </span>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2">
                        {/* Notifications */}
                        <button
                            className="relative p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                            aria-label="Notifications"
                        >
                            <Bell size={20} aria-hidden="true" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
                        </button>

                        {/* User Menu */}
                        <div className="relative">
                            <button
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                                className="flex items-center gap-2 p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                                aria-label="User menu"
                                aria-expanded={userMenuOpen}
                                aria-haspopup="true"
                            >
                                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                                    <User size={16} className="text-brand-600" aria-hidden="true" />
                                </div>
                                <span className="hidden sm:block font-medium text-neutral-900">{storeInfo?.name || 'Seller'}</span>
                            </button>

                            {userMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-neutral-200 py-2 z-50 animate-scale-in">
                                        <div className="px-4 py-3 border-b border-neutral-200">
                                            <p className="font-medium text-neutral-900 text-sm">{storeInfo?.name}</p>
                                            <p className="text-xs text-neutral-500 truncate">@{storeInfo?.username}</p>
                                        </div>
                                        <Link href="/store" className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900">
                                            <HomeIcon size={16} aria-hidden="true" />
                                            Dashboard
                                        </Link>
                                        <Link href="/store/add-product" className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900">
                                            <SquarePlus size={16} aria-hidden="true" />
                                            Add Product
                                        </Link>
                                        <Link href="/store/manage-product" className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900">
                                            <SquarePen size={16} aria-hidden="true" />
                                            Manage Products
                                        </Link>
                                        <Link href="/store/orders" className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900">
                                            <LayoutList size={16} aria-hidden="true" />
                                            Orders
                                        </Link>
                                        <hr className="divider my-2" />
                                        <Link href="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900">
                                            <Settings size={16} aria-hidden="true" />
                                            Settings
                                        </Link>
                                        <button onClick={() => signOut({ callbackUrl: '/' })} className="flex items-center gap-3 px-4 py-2 text-sm text-error hover:bg-error/10 w-full text-left">
                                            <LogOut size={16} aria-hidden="true" />
                                            Sign Out
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar Overlay */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-[250] bg-black/50 animate-fade-in" onClick={() => setMobileMenuOpen(false)} />
            )}
        </header>
    )
}

export default StoreNavbar