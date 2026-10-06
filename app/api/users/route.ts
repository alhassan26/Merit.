import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET all users
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: {
        store: true,
        Address: true,
        _count: {
          select: {
            buyerOrders: true,
            ratings: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length
    })
  } catch (error) {
    console.error('GET /api/users error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch users',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new user
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { id, name, email, image, cart } = body

    // Validation
    if (!id || !name || !email) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['id', 'name', 'email']
        },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { id }
    })

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User already exists',
          userId: id
        },
        { status: 409 }
      )
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        id,
        name,
        email,
        image: image || '',
        cart: cart || {}
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        data: user
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/users error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}