import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin'

// GET all coupons (admin only)
export async function GET() {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: coupons,
      count: coupons.length,
    })
  } catch (error) {
    console.error('GET /api/admin/coupons error:', error)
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

// POST create a coupon (admin only)
export async function POST(request: Request) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const body = await request.json()
    const { code, description, discount, forNewUser, forMember, isPublic, expiresAt } = body

    if (!code || !description || discount === undefined || !expiresAt) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['code', 'description', 'discount', 'expiresAt'],
        },
        { status: 400 }
      )
    }

    const normalizedCode = String(code).trim().toUpperCase()
    const numericDiscount = Number(discount)
    if (Number.isNaN(numericDiscount) || numericDiscount < 1 || numericDiscount > 100) {
      return NextResponse.json(
        { success: false, error: 'Discount must be a number between 1 and 100' },
        { status: 400 }
      )
    }

    const expiry = new Date(expiresAt)
    if (Number.isNaN(expiry.getTime())) {
      return NextResponse.json({ success: false, error: 'Invalid expiry date' }, { status: 400 })
    }

    const existing = await prisma.coupon.findUnique({ where: { code: normalizedCode } })
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'A coupon with this code already exists' },
        { status: 409 }
      )
    }

    const coupon = await prisma.coupon.create({
      data: {
        code: normalizedCode,
        description: String(description),
        discount: numericDiscount,
        forNewUser: Boolean(forNewUser),
        forMember: Boolean(forMember),
        isPublic: Boolean(isPublic),
        expiresAt: expiry,
      },
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Coupon created successfully',
        data: coupon,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/admin/coupons error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create coupon',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
