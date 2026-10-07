import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET single user by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: (await params).id },
      include: {
        store: true,
        Address: true,
        buyerOrders: {
          include: {
            orderItems: true
          }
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

// PATCH update user
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json()
    const { name, email, image, cart } = body

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id: (await params).id }
    })

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found'
        },
        { status: 404 }
      )
    }

    // Update user
    const user = await prisma.user.update({
      where: { id: (await params).id },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(image !== undefined && { image }),
        ...(cart !== undefined && { cart })
      }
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

// DELETE user
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: (await params).id },
      include: {
        store: true,
        buyerOrders: true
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

    // Check if user has a store
    if (user.store) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete user with an active store. Delete the store first.'
        },
        { status: 400 }
      )
    }

    // Delete user (cascades to addresses and ratings due to schema)
    await prisma.user.delete({
      where: { id: (await params).id }
    })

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