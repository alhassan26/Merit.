'use client'
import { useState } from "react"
import { uploadFiles } from "@/lib/uploadthing"
import toast from "react-hot-toast"

/**
 * Uploads selected File objects to the given Uploadthing endpoint
 * and returns the uploaded URLs via onUploaded.
 *
 * Props:
 * - endpoint: "productImage" | "storeLogo" | "profileImage"
 * - files: array of File objects (null entries are ignored)
 * - onUploaded: (urls: string[]) => void
 */
export default function ImageUpload({ endpoint, files, onUploaded, label = "Upload Image", disabled = false }) {
    const [uploading, setUploading] = useState(false)

    const handleUpload = async () => {
        const fileList = (files || []).filter(Boolean)
        if (fileList.length === 0) {
            toast.error("Please select an image first")
            return
        }
        setUploading(true)
        try {
            const response = await uploadFiles(endpoint, { files: fileList })
            const urls = response.map((file) => file.url)
            onUploaded(urls)
            toast.success(urls.length > 1 ? "Images uploaded successfully" : "Image uploaded successfully")
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Failed to upload image")
        } finally {
            setUploading(false)
        }
    }

    return (
        <button
            type="button"
            onClick={handleUpload}
            disabled={uploading || disabled}
            className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {uploading ? "Uploading..." : label}
        </button>
    )
}
