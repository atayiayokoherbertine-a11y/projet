import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * DELETE /api/cart/clear
 * Vide complètement le panier de l'utilisateur
 */
export async function DELETE(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 401 }
      )
    }

    console.log(`[CART CLEAR] Clearing cart for user: ${userId}`)

    const result = await prisma.cartItem.deleteMany({
      where: { userId },
    })

    

    console.log(`[CART CLEAR] Deleted ${result.count} items from cart`)

    return NextResponse.json({
      success: true,
      message: 'Cart cleared successfully',
      deletedCount: result.count,
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('[CART CLEAR] Error:', errorMessage, error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to clear cart',
        details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      },
      { status: 500 }
    )
  }
}
