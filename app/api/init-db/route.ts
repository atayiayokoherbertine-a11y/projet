import { NextRequest, NextResponse } from 'next/server'
import { initDB } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    await initDB()
    return NextResponse.json({
      success: true,
      message: 'Database initialized successfully',
    })
  } catch (error) {
    console.error('Error initializing database:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to initialize database',
      },
      { status: 500 }
    )
  }
}
