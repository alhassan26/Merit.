import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET all orders
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const storeId = searchParams.get('storeId')
    const status = searchParams.get('status')

    // Build where clause
    const where: any = {}
    if (userId) where.userId = userId
    if (storeId) where.storeId = storeId
    if (status) where.status = status

    const orders = await prisma.order.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        store: {
          select: {
            id: true,
            name: true,
            username: true
          }
        },
        address: true,
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                images: true,
                price: true
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      data: orders,
      count: orders.length
    })
  } catch (error) {
    console.error('GET /api/orders error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch orders',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new order
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { total, userId, storeId, addressId, isPaid, paymentMethod, isCouponUsed, coupon, orderItems } = body

    // Validation
    if (!total || !userId || !storeId || !addressId || paymentMethod === undefined || !orderItems) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['total', 'userId', 'storeId', 'addressId', 'paymentMethod', 'orderItems']
        },
        { status: 400 }
      )
    }

    // Validate total
    if (typeof total !== 'number' || total <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Total must be a positive number'
        },
        { status: 400 }
      )
    }

    // Validate orderItems
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Order items must be a non-empty array'
        },
        { status: 400 }
      )
    }

    // Validate each order item
    for (const item of orderItems) {
      if (!item.productId || !item.quantity || !item.price) {
        return NextResponse.json(
          {
            success: false,
            error: 'Each order item must have productId, quantity, and price'
          },
          { status: 400 }
        )
      }
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found',
          userId
        },
        { status: 404 }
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

    // Check if address exists
    const address = await prisma.address.findUnique({
      where: { id: addressId }
    })

    if (!address) {
      return NextResponse.json(
        {
          success: false,
          error: 'Address not found',
          addressId
        },
        { status: 404 }
      )
    }

    // Create order with order items
    const order = await prisma.order.create({
      data: {
        total,
        userId,
        storeId,
        addressId,
        isPaid: isPaid || false,
        paymentMethod,
        isCouponUsed: isCouponUsed || false,
        coupon: coupon || {},
        orderItems: {
          create: orderItems.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        store: {
          select: {
            id: true,
            name: true,
            username: true
          }
        },
        address: true,
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                images: true,
                price: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Order created successfully',
        data: order
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/orders error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create order',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}