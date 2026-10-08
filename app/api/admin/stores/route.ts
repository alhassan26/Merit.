import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin'

// GET all stores for the admin panel, optionally filtered by status.
export async function GET(request: Request) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    const stores = await prisma.store.findMany({
      where: status ? { status } : undefined,
      include: {
        user: {
          select: { id: true, name: true, email: true, image: true },
        },
        _count: {
          select: { Product: true, Order: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: stores,
      count: stores.length,
    })
  } catch (error) {
    console.error('GET /api/admin/stores error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stores',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
