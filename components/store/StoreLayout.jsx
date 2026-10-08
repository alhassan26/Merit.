"use client"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Loading from "../Loading"
import StoreNavbar from "./StoreNavbar"
import StoreSidebar from "./StoreSidebar"

const StoreLayout = ({ children }) => {

    const { data: session, status } = useSession()
    const router = useRouter()

    const [storeInfo, setStoreInfo] = useState(null)
    const [state, setState] = useState("loading") // loading | ok | unauthorized

    useEffect(() => {
        if (status === 'loading') return
        if (status === 'unauthenticated') {
            router.replace('/login')
            return
        }

        const fetchStore = async () => {
            try {
                const res = await fetch('/api/stores')
                const data = await res.json()
                const store = data.success && data.data.find((s) => s.userId === session.user.id)
                if (store && store.status === 'approved') {
                    setStoreInfo(store)
                    setState('ok')
                } else {
                    setState('unauthorized')
                }
            } catch (error) {
                setState('unauthorized')
            }
        }

        if (status === 'authenticated') fetchStore()
    }, [status, session, router])

    if (state === 'loading') return <Loading />

    if (state === 'unauthorized') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-2xl sm:text-4xl font-semibold text-neutral-500">You are not authorized to access this page</h1>
                <p className="text-neutral-400 mt-3">You need an approved store to open the seller dashboard.</p>
                <a href="/create-store" className="btn btn-primary mt-8 flex items-center gap-2 p-2">
                    Apply to become a seller
                </a>
            </div>
        )
    }

    return (
        <div className="flex h-screen flex-col">
            <StoreNavbar storeInfo={storeInfo} />
            <div className="flex flex-1 overflow-hidden">
                <StoreSidebar storeInfo={storeInfo} />
                <main className="flex-1 p-5 lg:p-10 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default StoreLayout
