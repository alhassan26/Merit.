'use client'
import { assets } from "@/assets/assets"
import { useEffect, useState } from "react"
import Image from "next/image"
import toast from "react-hot-toast"
import Loading from "@/components/Loading"
import ImageUpload from "@/components/upload/ImageUpload"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function CreateStore() {

    const { data: session, status: authStatus } = useSession()
    const router = useRouter()

    const [alreadySubmitted, setAlreadySubmitted] = useState(false)
    const [status, setStatus] = useState("")
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState("")
    const [logoUrl, setLogoUrl] = useState("")

    const [storeInfo, setStoreInfo] = useState({
        name: "",
        username: "",
        description: "",
        email: "",
        contact: "",
        address: "",
        image: null
    })

    const onChangeHandler = (e) => {
        setStoreInfo({ ...storeInfo, [e.target.name]: e.target.value })
    }

    const fetchSellerStatus = async () => {
        // Check if the user has already submitted a store
        try {
            const res = await fetch('/api/stores')
            const data = await res.json()
            if (data.success) {
                const store = data.data.find((s) => s.userId === session.user.id)
                if (store) {
                    setAlreadySubmitted(true)
                    setStatus(store.status)
                    if (store.status === 'approved') {
                        setMessage('Your store has been approved!')
                        setTimeout(() => router.push('/store'), 5000)
                    } else if (store.status === 'pending') {
                        setMessage('Your store is under review. Please wait for admin approval.')
                    } else {
                        setMessage(`Your store application has been ${store.status}. Please contact support.`)
                    }
                }
            }
        } catch (error) {
            toast.error('Failed to fetch store status')
        } finally {
            setLoading(false)
        }
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        if (submitting) return
        if (!logoUrl) throw new Error('Please upload your store logo first')
        setSubmitting(true)
        try {
            const res = await fetch('/api/stores', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: session.user.id,
                    name: storeInfo.name,
                    username: storeInfo.username,
                    email: storeInfo.email,
                    contact: storeInfo.contact,
                    logo: logoUrl,
                    description: storeInfo.description,
                    address: storeInfo.address
                })
            })
            const data = await res.json()
            if (!data.success) throw new Error(data.error || 'Failed to create store')
            setAlreadySubmitted(true)
            setStatus('pending')
            setMessage('Your store has been submitted! Please wait for admin approval.')
        } finally {
            setSubmitting(false)
        }
    }

    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login')
        } else if (authStatus === 'authenticated') {
            fetchSellerStatus()
        }
    }, [authStatus])

    return !loading ? (
        <>
            {!alreadySubmitted ? (
                <div className="mx-6 min-h-[70vh] my-16">
                    <form onSubmit={e => toast.promise(onSubmitHandler(e), { loading: "Submitting data...", success: "Done", error: e => e.message })} className="max-w-7xl mx-auto flex flex-col items-start gap-3 text-slate-500">
                        {/* Title */}
                        <div>
                            <h1 className="text-3xl ">Add Your <span className="text-slate-800 font-medium">Store</span></h1>
                            <p className="max-w-lg">To become a seller on GoCart, submit your store details for review. Your store will be activated after admin verification.</p>
                        </div>

                        <label className="mt-10 cursor-pointer">
                            Store Logo
                            <Image src={storeInfo.image ? URL.createObjectURL(storeInfo.image) : assets.upload_area} className="rounded-lg mt-2 h-16 w-auto" alt="" width={150} height={100} />
                            <input type="file" accept="image/*" onChange={(e) => setStoreInfo({ ...storeInfo, image: e.target.files[0] })} hidden />
                        </label>
                        <ImageUpload
                            endpoint="storeLogo"
                            files={[storeInfo.image]}
                            onUploaded={(urls) => setLogoUrl(urls[0])}
                            label={logoUrl ? "Logo Uploaded ✓" : "Upload Logo"}
                            disabled={!storeInfo.image || !!logoUrl}
                        />

                        <p>Username</p>
                        <input name="username" onChange={onChangeHandler} value={storeInfo.username} type="text" placeholder="Enter your store username" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded" required />

                        <p>Name</p>
                        <input name="name" onChange={onChangeHandler} value={storeInfo.name} type="text" placeholder="Enter your store name" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded" required />

                        <p>Description</p>
                        <textarea name="description" onChange={onChangeHandler} value={storeInfo.description} rows={5} placeholder="Enter your store description" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded resize-none" required />

                        <p>Email</p>
                        <input name="email" onChange={onChangeHandler} value={storeInfo.email} type="email" placeholder="Enter your store email" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded" required />

                        <p>Contact Number</p>
                        <input name="contact" onChange={onChangeHandler} value={storeInfo.contact} type="text" placeholder="Enter your store contact number" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded" required />

                        <p>Address</p>
                        <textarea name="address" onChange={onChangeHandler} value={storeInfo.address} rows={5} placeholder="Enter your store address" className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2 rounded resize-none" required />

                        <button disabled={submitting} className="bg-slate-800 text-white px-12 py-2 rounded mt-10 mb-40 active:scale-95 hover:bg-slate-900 transition disabled:opacity-50">Submit</button>
                    </form>
                </div>
            ) : (
                <div className="min-h-[80vh] flex flex-col items-center justify-center">
                    <p className="sm:text-2xl lg:text-3xl mx-5 font-semibold text-slate-500 text-center max-w-2xl">{message}</p>
                    {status === "approved" && <p className="mt-5 text-slate-400">redirecting to dashboard in <span className="font-semibold">5 seconds</span></p>}
                </div>
            )}
        </>
    ) : (<Loading />)
}
