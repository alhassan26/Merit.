import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET all products
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const storeId = searchParams.get('storeId')
    const category = searchParams.get('category')
    const inStock = searchParams.get('inStock')

    // Build where clause
    const where: any = {}
    if (storeId) where.storeId = storeId
    if (category) where.category = category
    if (inStock !== null) where.inStock = inStock === 'true'

    const products = await prisma.product.findMany({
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
        rating: {
          select: {
            id: true,
            rating: true
          }
        },
        _count: {
          select: {
            orderItems: true,
            rating: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      data: products,
      count: products.length
    })
  } catch (error) {
    console.error('GET /api/products error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new product
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, description, mrp, price, images, category, storeId, inStock } = body

    // Validation
    if (!name || !description || !mrp || !price || !images || !category || !storeId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['name', 'description', 'mrp', 'price', 'images', 'category', 'storeId']
        },
        { status: 400 }
      )
    }

    // Validate price
    if (typeof price !== 'number' || price <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Price must be a positive number'
        },
        { status: 400 }
      )
    }

    if (typeof mrp !== 'number' || mrp <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'MRP must be a positive number'
        },
        { status: 400 }
      )
    }

    if (price > mrp) {
      return NextResponse.json(
        {
          success: false,
          error: 'Price cannot be greater than MRP'
        },
        { status: 400 }
      )
    }

    // Validate images
    if (!Array.isArray(images) || images.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Images must be a non-empty array'
        },
        { status: 400 }
      )
    }

    // Check if store exists
    const store = await prisma.store.findUnique({
      where: { id: storeId }
    })

    if (!store) {
      return NextResponse.json(
        {
          success: false,
          error: 'Store not found',
          storeId
        },
        { status: 404 }
      )
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        name,
        description,
        mrp,
        price,
        images,
        category,
        storeId,
        inStock: inStock !== undefined ? inStock : true
      },
      include: {
        store: {
          select: {
            id: true,
            name: true,
            username: true,
            logo: true
          }
        }
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Product created successfully',
        data: product
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/products error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}