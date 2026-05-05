import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * POST /api/orders
 * Convertit le panier en commande
 */
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')
    const body = await request.json()
    const { shippingAddress, paymentMethod } = body

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 401 }
      )
    }

    if (!shippingAddress || !paymentMethod) {
      return NextResponse.json(
        { success: false, error: 'Shipping address and payment method are required' },
        { status: 400 }
      )
    }

    // Récupérer les articles du panier
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
    })

    // Récupérer les produits liés aux items du panier
    const productIds = cartItems.map((ci) => ci.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    })
    const productMap = new Map(products.map((p) => [p.id, p]))

    if (cartItems.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Calculer le total
    const total = cartItems.reduce((sum, item) => {
      const prod = productMap.get(item.productId)
      if (!prod) return sum
      return sum + Number(prod.price) * item.quantity
    }, 0)

    // Générer un numéro de commande unique
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Créer la commande avec les articles
    const order = await prisma.order.create({
      data: {
        userId,
        orderNumber,
        total: total.toString(),
        shippingAddress,
        paymentMethod,
        status: 'pending',
        estimatedDelivery: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 jours plus tard
        orderItems: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: (productMap.get(item.productId)?.price ?? 0).toString(),
          })),
        },
      },
      include: {
        orderItems: {
          include: { product: true },
        },
      },
    })

    // Vider le panier après la création de la commande
    await prisma.cartItem.deleteMany({
      where: { userId },
    })

    return NextResponse.json({
      success: true,
      data: order,
      message: 'Order created successfully',
    })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

/**
 * GET /api/orders
 * Récupère les commandes de l'utilisateur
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

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: orders,
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
