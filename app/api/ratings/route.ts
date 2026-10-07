import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET all ratings for a product
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const productId = searchParams.get('productId')
    const userId = searchParams.get('userId')
    const storeId = searchParams.get('storeId')

    const where: any = {}
    if (productId) where.productId = productId
    if (userId) where.userId = userId
    if (storeId) where.product = { storeId }

    const ratings = await prisma.rating.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        product: {
          select: {
            id: true,
            name: true,
            images: true,
            category: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Calculate average rating if productId is provided
    let averageRating = null
    if (productId && ratings.length > 0) {
      const sum = ratings.reduce((acc, r) => acc + r.rating, 0)
      averageRating = sum / ratings.length
    }

    return NextResponse.json({
      success: true,
      data: ratings,
      count: ratings.length,
      averageRating
    })
  } catch (error) {
    console.error('GET /api/ratings error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch ratings',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new rating
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { rating, review, userId, productId, orderId } = body

    // Validation
    if (!rating || !review || !userId || !productId || !orderId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['rating', 'review', 'userId', 'productId', 'orderId']
        },
        { status: 400 }
      )
    }

    // Validate rating value
    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rating must be between 1 and 5'
        },
        { status: 400 }
      )
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found'
        },
        { status: 404 }
      )
    }

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId }
    })

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found'
        },
        { status: 404 }
      )
    }

    // Check if user already rated this product for this order
    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_productId_orderId: {
          userId,
          productId,
          orderId
        }
      }
    })

    if (existingRating) {
      return NextResponse.json(
        {
          success: false,
          error: 'You have already rated this product for this order'
        },
        { status: 409 }
      )
    }

    // Create rating
    const newRating = await prisma.rating.create({
      data: {
        rating,
        review,
        userId,
        productId,
        orderId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        product: {
          select: {
            id: true,
            name: true
          }
        }
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Rating created successfully',
        data: newRating
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/ratings error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create rating',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}