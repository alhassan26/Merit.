import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { requireAdmin } from '@/lib/admin'

// GET all users (admin only)
export async function GET() {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        isPlus: true,
        plusSince: true,
        store: { select: { id: true, name: true, username: true, status: true, isActive: true } },
        _count: {
          select: {
            buyerOrders: true,
            ratings: true
          }
        }
      },
      orderBy: { name: 'asc' }
    })

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length
    })
  } catch (error) {
    console.error('GET /api/users error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch users',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// POST create new user (public registration)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { id, name, email, image, cart, password } = body

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['name', 'email', 'password']
        },
        { status: 400 }
      )
    }

    if (String(password).length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    const normalizedEmail = String(email).trim().toLowerCase()
    const hashedPassword = await bcrypt.hash(String(password), 10)

    // If an account with this email already exists but has no password (e.g.
    // created through OAuth or an older version), let the user claim it by
    // setting a password.
    const existingUser = await prisma.user.findFirst({ where: { email: normalizedEmail } })

    if (existingUser) {
      if (existingUser.password) {
        return NextResponse.json(
          {
            success: false,
            error: 'An account with this email already exists'
          },
          { status: 409 }
        )
      }

      const claimed = await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          password: hashedPassword,
          ...(name && { name }),
          ...(image !== undefined && { image }),
        },
      })

      return NextResponse.json(
        {
          success: true,
          message: 'Password set successfully',
          data: { id: claimed.id, name: claimed.name, email: claimed.email, image: claimed.image }
        },
        { status: 200 }
      )
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        id: id || `user-${Date.now()}`,
        name,
        email: normalizedEmail,
        image: image || '',
        cart: cart || {},
        password: hashedPassword,
      }
    })

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        data: { id: user.id, name: user.name, email: user.email, image: user.image }
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/users error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
