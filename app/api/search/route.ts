import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET search products
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const category = searchParams.get('category')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const inStock = searchParams.get('inStock')
    const sortBy = searchParams.get('sortBy') || 'relevance'
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: 'Search query must be at least 2 characters'
        },
        { status: 400 }
      )
    }

    // Build where clause
    const where: any = {
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { category: { contains: query, mode: 'insensitive' } }
      ]
    }

    if (category) {
      where.category = { contains: category, mode: 'insensitive' }
    }

    if (minPrice) {
      where.price = { ...where.price, gte: parseFloat(minPrice) }
    }

    if (maxPrice) {
      where.price = { ...where.price, lte: parseFloat(maxPrice) }
    }

    if (inStock !== null && inStock !== undefined) {
      where.inStock = inStock === 'true'
    }

    // Build orderBy clause
    let orderBy: any = { createdAt: 'desc' }
    if (sortBy === 'price-asc') {
      orderBy = { price: 'asc' }
    } else if (sortBy === 'price-desc') {
      orderBy = { price: 'desc' }
    } else if (sortBy === 'name') {
      orderBy = { name: 'asc' }
    }

    // Execute search with pagination
    const [products, totalCount] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          store: {
            select: {
              id: true,
              name: true,
              username: true,
              logo: true
            }
          },
          _count: {
            select: {
              orderItems: true,
              rating: true
            }
          }
        },
        orderBy,
        take: limit,
        skip: offset
      }),
      prisma.product.count({ where })
    ])

    // Get categories from results for filtering
    const categories = [...new Set(products.map(p => p.category))]

    return NextResponse.json({
      success: true,
      query,
      data: products,
      count: products.length,
      totalCount,
      pagination: {
        limit,
        offset,
        hasMore: offset + products.length < totalCount
      },
      filters: {
        categories,
        priceRange: products.length > 0 ? {
          min: Math.min(...products.map(p => p.price)),
          max: Math.max(...products.map(p => p.price))
        } : null
      }
    })
  } catch (error) {
    console.error('GET /api/search error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Search failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}