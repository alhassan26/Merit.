'use client'
import Link from 'next/link'
import Image from 'next/image'

export function ProductCard({ product }) {
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
          {product.images && product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
              {discount}% OFF
            </div>
          )}
        </div>

        <div className="mt-3 space-y-1">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-brand-600">
            {product.name}
          </h3>

          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.mrp > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.mrp.toFixed(2)}
              </span>
            )}
          </div>

          {product.store && (
            <p className="text-xs text-gray-500">
              by {product.store.name}
            </p>
          )}

          {product._count?.rating > 0 && (
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <span>⭐</span>
              <span>({product._count.rating} reviews)</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}