import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { getSessionUser, isAdminUser } from '@/lib/admin'

// Fields that are safe to return to the client.
const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  image: true,
  role: true,
  isPlus: true,
  plusSince: true,
  cart: true,
  store: true,
}

// GET single user by ID (self or admin)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id
    const sessionUser = await getSessionUser()

    if (!sessionUser || (sessionUser.id !== id && !isAdminUser(sessionUser))) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        ...publicUserSelect,
        buyerOrders: {
          include: { orderItems: true }
        },
        ratings: true,
        _count: {
          select: {
            buyerOrders: true,
            ratings: true
          }
        }
      }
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

    return NextResponse.json({
      success: true,
      data: user
    })
  } catch (error) {
    console.error('GET /api/users/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// PATCH update user (self or admin)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id
    const sessionUser = await getSessionUser()
    const isAdmin = isAdminUser(sessionUser)

    if (!sessionUser || (sessionUser.id !== id && !isAdmin)) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { name, email, image, cart, isPlus, role } = body

    const existingUser = await prisma.user.findUnique({ where: { id } })
    if (!existingUser) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 })
    }

    // Only admins may change a user's role or someone else's email.
    const data: Record<string, unknown> = {}
    if (name !== undefined) data.name = String(name)
    if (image !== undefined) data.image = String(image)
    if (cart !== undefined) data.cart = cart
    if (isPlus !== undefined) {
      data.isPlus = Boolean(isPlus)
      data.plusSince = Boolean(isPlus) ? existingUser.plusSince || new Date() : null
    }
    if (email !== undefined && (isAdmin || sessionUser.id === id)) {
      data.email = String(email).trim().toLowerCase()
    }
    if (role !== undefined && isAdmin) {
      data.role = role === 'admin' ? 'admin' : 'user'
    }

    const user = await prisma.user.update({
      where: { id },
      data,
      select: publicUserSelect,
    })

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      data: user
    })
  } catch (error) {
    console.error('PATCH /api/users/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// DELETE user (admin only)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id
    const sessionUser = await getSessionUser()

    if (!isAdminUser(sessionUser)) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
    }

    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        store: true,
        buyerOrders: true
      }
    })

    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 })
    }

    if (user.store) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete user with an active store. Delete the store first.'
        },
        { status: 400 }
      )
    }

    if (user.buyerOrders.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete a user with orders.'
        },
        { status: 400 }
      )
    }

    // Delete user (cascades to addresses and ratings due to schema)
    await prisma.user.delete({ where: { id } })

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully'
    })
  } catch (error) {
    console.error('DELETE /api/users/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
