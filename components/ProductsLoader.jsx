'use client'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setProduct } from '@/lib/features/product/productSlice'

// Fetches products from the API once on mount and populates the Redux store
export default function ProductsLoader() {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products')
                const data = await res.json()
                if (data.success) {
                    dispatch(setProduct(data.data))
                }
            } catch (error) {
                console.error('Failed to load products:', error)
            }
        }
        fetchProducts()
    }, [dispatch])

    return null
}
