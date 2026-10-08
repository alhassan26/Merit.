import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin'

// PATCH update a store's approval status / active flag (admin only)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const id = (await params).id
    const body = await request.json()
    const { status, isActive } = body

    const existingStore = await prisma.store.findUnique({ where: { id } })
    if (!existingStore) {
      return NextResponse.json({ success: false, error: 'Store not found' }, { status: 404 })
    }

    const allowedStatuses = ['pending', 'approved', 'rejected']
    if (status !== undefined && !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: `Status must be one of: ${allowedStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    // Approving activates the store, rejecting deactivates it.
    let nextIsActive = isActive
    if (nextIsActive === undefined && status !== undefined) {
      nextIsActive = status === 'approved' ? true : false
    }

    const store = await prisma.store.update({
      where: { id },
      data: {
        ...(status !== undefined && { status }),
        ...(nextIsActive !== undefined && { isActive: Boolean(nextIsActive) }),
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, image: true },
        },
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Store updated successfully',
      data: store,
    })
  } catch (error) {
    console.error('PATCH /api/admin/stores/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update store',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
