import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/admin'

// GET all addresses for current user
export async function GET() {
  try {
    const user = await getSessionUser()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const addresses = await prisma.address.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: addresses,
      count: addresses.length,
    })
  } catch (error) {
    console.error('GET /api/addresses error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch addresses', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// POST create new address
export async function POST(request: Request) {
  try {
    const user = await getSessionUser()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name, email, street, city, state, zip, country, phone } = body

    // Validation
    if (!name || !email || !street || !city || !state || !zip || !country || !phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields', required: ['name', 'email', 'street', 'city', 'state', 'zip', 'country', 'phone'] },
        { status: 400 }
      )
    }

    const address = await prisma.address.create({
      data: {
        userId: user.id,
        name,
        email,
        street,
        city,
        state,
        zip,
        country,
        phone,
      },
    })

    return NextResponse.json(
      { success: true, message: 'Address created successfully', data: address },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/addresses error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create address', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}