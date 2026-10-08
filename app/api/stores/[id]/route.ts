import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { getSessionUser, isAdminUser } from '@/lib/admin'

// GET single store by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const store = await prisma.store.findUnique({
      where: { id: (await params).id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true
          }
        },
        Product: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        },
        Order: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        },
        _count: {
          select: {
            Product: true,
            Order: true
          }
        }
      }
    })

    if (!store) {
      return NextResponse.json(
        {
          success: false,
          error: 'Store not found'
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: store
    })
  } catch (error) {
    console.error('GET /api/stores/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch store',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// PATCH update store
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json()
    const { name, username, email, contact, logo, description, address, status, isActive } = body

    // Check if store exists
    const existingStore = await prisma.store.findUnique({
      where: { id: (await params).id }
    })

    if (!existingStore) {
      return NextResponse.json(
        {
          success: false,
          error: 'Store not found'
        },
        { status: 404 }
      )
    }

    // Only the store owner or an admin may update a store, and only admins may
    // change the approval status / active flag.
    const sessionUser = await getSessionUser()
    const isAdmin = isAdminUser(sessionUser)
    if (!sessionUser || (sessionUser.id !== existingStore.userId && !isAdmin)) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
    }
    if ((status !== undefined || isActive !== undefined) && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can change a store status' },
        { status: 403 }
      )
    }

    // Check username uniqueness if changing
    if (username && username !== existingStore.username) {
      const usernameExists = await prisma.store.findUnique({
        where: { username }
      })

      if (usernameExists) {
        return NextResponse.json(
          {
            success: false,
            error: 'Username already taken'
          },
          { status: 409 }
        )
      }
    }

    // Update store
    const store = await prisma.store.update({
      where: { id: (await params).id },
      data: {
        ...(name && { name }),
        ...(username && { username }),
        ...(email && { email }),
        ...(contact && { contact }),
        ...(logo && { logo }),
        ...(description && { description }),
        ...(address && { address }),
        ...(isAdmin && status && { status }),
        ...(isAdmin && isActive !== undefined && { isActive })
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

    return NextResponse.json({
      success: true,
      message: 'Store updated successfully',
      data: store
    })
  } catch (error) {
    console.error('PATCH /api/stores/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update store',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// DELETE store
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if store exists
    const store = await prisma.store.findUnique({
      where: { id: (await params).id },
      include: {
        Product: true,
        Order: true
      }
    })

    if (!store) {
      return NextResponse.json(
        {
          success: false,
          error: 'Store not found'
        },
        { status: 404 }
      )
    }

    // Check if store has products or orders
    if (store.Product.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete store with products. Delete all products first.',
          productCount: store.Product.length
        },
        { status: 400 }
      )
    }

    if (store.Order.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete store with orders.',
          orderCount: store.Order.length
        },
        { status: 400 }
      )
    }

    // Delete store
    await prisma.store.delete({
      where: { id: (await params).id }
    })

    return NextResponse.json({
      success: true,
      message: 'Store deleted successfully'
    })
  } catch (error) {
    console.error('DELETE /api/stores/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete store',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}