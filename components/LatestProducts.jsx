'use client'
import React from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'

const LatestProducts = () => {
    const displayQuantity = 8
    const products = useSelector(state => state.product.list)

    if (!products.length) return null

    const latestProducts = products
        .slice()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, displayQuantity)

    return (
        <section className="section bg-neutral-50" aria-labelledby="latest-products-heading">
            <div className="container">
                <Title
                    id="latest-products-heading"
                    title="Latest Arrivals"
                    description={`Showing ${latestProducts.length} of ${products.length} products`}
                    href="/shop"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {latestProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LatestProducts