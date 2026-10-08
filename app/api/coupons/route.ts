import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET active public coupons (public - no auth required)
export async function GET() {
  try {
    const now = new Date()
    const coupons = await prisma.coupon.findMany({
      where: {
        isPublic: true,
        expiresAt: { gt: now },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: coupons,
      count: coupons.length,
    })
  } catch (error) {
    console.error('GET /api/coupons error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch coupons',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}