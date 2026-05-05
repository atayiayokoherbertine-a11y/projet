import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function isUuid(value: unknown) {
  return typeof value === 'string' && /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(value)
}

async function attachProductsToCartItems(cartItems: any[]) {
  if (!cartItems || cartItems.length === 0) return cartItems
  const productIds = Array.from(new Set(cartItems.map((c) => c.productId)))
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } })
  const productMap = new Map(products.map((p: any) => [p.id, p]))
  return cartItems.map((c) => ({ ...c, product: productMap.get(c.productId) ?? null }))
}

/**
 * GET /api/cart
 * Récupère le panier de l'utilisateur authentifié
 */
export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 401 }
      )
    }

    if (!isUuid(userId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid User ID format' },
        { status: 400 }
      )
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },

    })

    const enriched = await attachProductsToCartItems(cartItems as any[])

    return NextResponse.json({
      success: true,
      data: enriched,
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('[CART GET] Error:', errorMessage, error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch cart',
        details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      },
      { status: 500 }
    )
  }
}

/**
 * POST /api/cart
 * Ajoute un article au panier
 */
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')
    const body = await request.json()
    const { productId, quantity = 1 } = body

    if (!userId || !productId) {
      return NextResponse.json(
        { success: false, error: 'User ID and Product ID are required' },
        { status: 400 }
      )
    }

    if (!isUuid(userId) || !isUuid(productId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid User ID or Product ID format' },
        { status: 400 }
      )
    }

    const qty = Number(quantity ?? 1)
    if (!Number.isInteger(qty) || qty <= 0) {
      return NextResponse.json(
        { success: false, error: 'Quantity must be a positive integer' },
        { status: 400 }
      )
    }

    // Vérifier que le produit existe
    const product = await prisma.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      )
    }

    // Créer ou mettre à jour le panier
    const cartItem = await prisma.cartItem.upsert({
      where: {
        userId_productId: { userId, productId },
      },
      create: { userId, productId, quantity: qty },
      update: { quantity: { increment: qty } },
    })

    const result = { ...cartItem, product }

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error('Error adding to cart:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to add to cart' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/cart
 * Met à jour la quantité d'un article
 */
export async function PUT(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')
    const body = await request.json()
    const { productId, quantity } = body

    if (!userId || !productId) {
      return NextResponse.json(
        { success: false, error: 'User ID and Product ID are required' },
        { status: 400 }
      )
    }

    if (!isUuid(userId) || !isUuid(productId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid User ID or Product ID format' },
        { status: 400 }
      )
    }

    const qty = Number(quantity)
    if (!Number.isInteger(qty)) {
      return NextResponse.json(
        { success: false, error: 'Quantity must be an integer' },
        { status: 400 }
      )
    }

    if (qty <= 0) {
      // Supprimer l'article si la quantité est <= 0
      await prisma.cartItem.delete({
        where: {
          userId_productId: { userId, productId },
        },
      })

      return NextResponse.json({
        success: true,
        message: 'Item removed from cart',
      })
    }

    const cartItem = await prisma.cartItem.update({
      where: {
        userId_productId: { userId, productId },
      },
      data: { quantity: qty },

    })

    const product = await prisma.product.findUnique({ where: { id: productId } })
    const result = { ...cartItem, product: product ?? null }

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error('Error updating cart:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update cart' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/cart
 * Supprime un article du panier
 */
export async function DELETE(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')
    const { searchParams } = new URL(request.url)
    const productId = searchParams.get('productId')

    if (!userId || !productId) {
      return NextResponse.json(
        { success: false, error: 'User ID and Product ID are required' },
        { status: 400 }
      )
    }

    if (!isUuid(userId) || !isUuid(productId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid User ID or Product ID format' },
        { status: 400 }
      )
    }

    await prisma.cartItem.delete({
      where: {
        userId_productId: { userId, productId },
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Item removed from cart',
    })
  } catch (error) {
    console.error('Error deleting from cart:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete from cart' },
      { status: 500 }
    )
  }
}
