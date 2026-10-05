'use client'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'

const BestSelling = () => {
    const displayQuantity = 8
    const products = useSelector(state => state.product.list)

    if (!products.length) return null

    const bestSellingProducts = products
        .slice()
        .sort((a, b) => b.rating.length - a.rating.length)
        .slice(0, displayQuantity)

    return (
        <section className="section" aria-labelledby="best-selling-heading">
            <div className="container">
                <Title
                    id="best-selling-heading"
                    title="Best Sellers"
                    description={`Showing ${bestSellingProducts.length} of ${products.length} products`}
                    href="/shop"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {bestSellingProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BestSelling