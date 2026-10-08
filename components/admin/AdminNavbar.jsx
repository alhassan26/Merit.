'use client'
import Link from "next/link"
import { signOut } from "next-auth/react"
import { LogOut, HomeIcon } from "lucide-react"

const AdminNavbar = ({ adminName = "Admin" }) => {

    return (
        <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
            <Link href="/" className="relative text-4xl font-semibold text-slate-700">
                <span className="text-neutral-950">Merit</span>
                <p className="absolute text-xs font-semibold -top-1 -right-15 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                    Admin
                </p>
            </Link>
            <div className="flex items-center gap-3">
                <p className="text-slate-600 text-sm">Hi, <span className="font-medium">{adminName}</span></p>
                <Link href="/" className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-800 hover:bg-brand-50 px-3 py-1.5 rounded transition">
                    <HomeIcon size={16} />
                    Back to Store
                </Link>
                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded transition"
                >
                    <LogOut size={16} />
                    Sign Out
                </button>
            </div>
        </div>
    )
}

export default AdminNavbar