import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/admin'

// DELETE address
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const id = (await params).id

    // Check if address exists and belongs to user
    const address = await prisma.address.findUnique({ where: { id } })
    if (!address) {
      return NextResponse.json({ success: false, error: 'Address not found' }, { status: 404 })
    }
    if (address.userId !== user.id) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 })
    }

    // Check if address is used in any orders
    const ordersCount = await prisma.order.count({ where: { addressId: id } })
    if (ordersCount > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete address used in orders' },
        { status: 400 }
      )
    }

    await prisma.address.delete({ where: { id } })

    return NextResponse.json({ success: true, message: 'Address deleted successfully' })
  } catch (error) {
    console.error('DELETE /api/addresses/[id] error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete address', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}