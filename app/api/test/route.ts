import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Test database connection
    const result = await prisma.$queryRaw`SELECT 1 as connected`

    // Get some basic stats
    const userCount = await prisma.user.count()
    const productCount = await prisma.product.count()

    return NextResponse.json({
      success: true,
      message: 'Database connected successfully',
      connectionTest: result,
      stats: {
        users: userCount,
        products: productCount
      }
    })
  } catch (error) {
    console.error('Database API error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to connect to database',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}