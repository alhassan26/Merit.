import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { getSessionUser, isAdminUser } from '@/lib/admin'

// GET all stores
export async function GET() {
  try {
    const stores = await prisma.store.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true
          }
        },
        _count: {
          select: {
            Product: true,
            Order: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: stores,
      count: stores.length
    })
  } catch (error) {
    console.error('GET /api/stores error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stores',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new store
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, name, username, email, contact, logo, description, address } = body

    // Validation
    if (!userId || !name || !username || !email || !contact || !logo || !description || !address) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['userId', 'name', 'username', 'email', 'contact', 'logo', 'description', 'address']
        },
        { status: 400 }
      )
    }

    // A user may only create their own store.
    const sessionUser = await getSessionUser()
    if (!sessionUser) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }
    if (sessionUser.id !== userId && !isAdminUser(sessionUser)) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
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

    // Check if user already has a store
    const existingStore = await prisma.store.findUnique({
      where: { userId }
    })

    if (existingStore) {
      return NextResponse.json(
        {
          success: false,
          error: 'User already has a store',
          storeId: existingStore.id
        },
        { status: 409 }
      )
    }

    // Check if username is taken
    const usernameExists = await prisma.store.findUnique({
      where: { username }
    })

    if (usernameExists) {
      return NextResponse.json(
        {
          success: false,
          error: 'Username already taken',
          username
        },
        { status: 409 }
      )
    }

    // Create store
    const store = await prisma.store.create({
      data: {
        userId,
        name,
        username,
        email,
        contact,
        logo,
        description,
        address,
        status: 'pending',
        isActive: false
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Store created successfully',
        data: store
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/stores error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create store',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}