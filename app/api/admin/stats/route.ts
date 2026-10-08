import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin'

// GET admin dashboard stats
export async function GET() {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const [products, orders, stores, paidOrders, allOrders] = await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.store.count(),
      prisma.order.aggregate({
        _sum: { total: true },
        where: { isPaid: true },
      }),
      prisma.order.findMany({
        select: { createdAt: true, total: true },
        orderBy: { createdAt: 'asc' },
      }),
    ])

    return NextResponse.json({
      success: true,
      data: {
        products,
        orders,
        stores,
        revenue: Math.round((paidOrders._sum.total || 0) * 100) / 100,
        allOrders,
      },
    })
  } catch (error) {
    console.error('GET /api/admin/stats error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch dashboard stats',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
