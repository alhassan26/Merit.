"use client"
import { useEffect, useState } from "react"
import Loading from "../Loading"
import { dummyStoreData } from "@/assets/assets"
import StoreNavbar from "./StoreNavbar"
import StoreSidebar from "./StoreSidebar"

const StoreLayout = ({ children }) => {

    const [isSeller, setIsSeller] = useState(false)
    const [loading, setLoading] = useState(true)
    const [storeInfo, setStoreInfo] = useState(null)

    const fetchIsSeller = async () => {
        setIsSeller(true)
        setStoreInfo(dummyStoreData)
        setLoading(false)
    }

    useEffect(() => {
        fetchIsSeller()
    }, [])

    if (loading) return <Loading />

    if (!isSeller) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-2xl sm:text-4xl font-semibold text-neutral-500">You are not authorized to access this page</h1>
                <a href="/" className="btn btn-primary mt-8 flex items-center gap-2">
                    Go to home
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