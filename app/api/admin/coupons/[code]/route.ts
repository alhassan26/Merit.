import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin'

// DELETE a coupon by code (admin only)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const code = (await params).code.toUpperCase()

    const existing = await prisma.coupon.findUnique({ where: { code } })
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Coupon not found' }, { status: 404 })
    }

    await prisma.coupon.delete({ where: { code } })

    return NextResponse.json({
      success: true,
      message: 'Coupon deleted successfully',
    })
  } catch (error) {
    console.error('DELETE /api/admin/coupons/[code] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete coupon',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
