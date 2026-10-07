import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET single product by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: (await params).id },
      include: {
        store: {
          select: {
            id: true,
            name: true,
            username: true,
            logo: true,
            email: true,
            contact: true
          }
        },
        rating: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true
              }
            }
          }
        },
        _count: {
          select: {
            orderItems: true,
            rating: true
          }
        }
      }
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

    return NextResponse.json({
      success: true,
      data: product
    })
  } catch (error) {
    console.error('GET /api/products/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// PATCH update product
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json()
    const { name, description, mrp, price, images, category, inStock } = body

    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: (await params).id }
    })

    if (!existingProduct) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found'
        },
        { status: 404 }
      )
    }

    // Validate price if provided
    if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Price must be a positive number'
        },
        { status: 400 }
      )
    }

    if (mrp !== undefined && (typeof mrp !== 'number' || mrp <= 0)) {
      return NextResponse.json(
        {
          success: false,
          error: 'MRP must be a positive number'
        },
        { status: 400 }
      )
    }

    // Check price <= mrp
    const finalPrice = price ?? existingProduct.price
    const finalMrp = mrp ?? existingProduct.mrp

    if (finalPrice > finalMrp) {
      return NextResponse.json(
        {
          success: false,
          error: 'Price cannot be greater than MRP'
        },
        { status: 400 }
      )
    }

    // Update product
    const product = await prisma.product.update({
      where: { id: (await params).id },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(mrp !== undefined && { mrp }),
        ...(price !== undefined && { price }),
        ...(images && { images }),
        ...(category && { category }),
        ...(inStock !== undefined && { inStock })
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

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    })
  } catch (error) {
    console.error('PATCH /api/products/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// DELETE product
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: (await params).id },
      include: {
        orderItems: true
      }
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

    // Check if product has orders
    if (product.orderItems.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cannot delete product with existing orders. Mark as out of stock instead.',
          orderCount: product.orderItems.length
        },
        { status: 400 }
      )
    }

    // Delete product
    await prisma.product.delete({
      where: { id: (await params).id }
    })

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully'
    })
  } catch (error) {
    console.error('DELETE /api/products/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete product',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}