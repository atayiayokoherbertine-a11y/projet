import { NextRequest, NextResponse } from 'next/server'
import { getOrdersByUserId, createOrder, addOrderItem } from '@/lib/db/orders'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'userId is required',
        },
        { status: 400 }
      )
    }

    const orders = await getOrdersByUserId(parseInt(userId))

    return NextResponse.json({
      success: true,
      data: orders,
      count: orders.length,
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch orders',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('Début de la création de commande...')
    
    // Vérifier la connexion à la base de données
    try {
      await query('SELECT 1') // Test de connexion simple
      console.log('Connexion à la base de données OK')
    } catch (dbError) {
      console.error('Erreur de connexion à la base de données:', dbError)
      return NextResponse.json(
        {
          success: false,
          error: 'Erreur de connexion à la base de données',
          details: dbError instanceof Error ? dbError.message : 'Unknown DB error'
        },
        { status: 500 }
      )
    }
    
    const body = await request.json()
    console.log('Données reçues:', JSON.stringify(body, null, 2))

    // Validation des données requises
    if (!body.user_id || !body.order_number || !body.total || !body.shipping_address || !body.payment_method) {
      console.error('Données manquantes:', {
        user_id: !!body.user_id,
        order_number: !!body.order_number,
        total: !!body.total,
        shipping_address: !!body.shipping_address,
        payment_method: !!body.payment_method
      })
      return NextResponse.json(
        {
          success: false,
          error: 'Données requises manquantes: user_id, order_number, total, shipping_address, payment_method',
        },
        { status: 400 }
      )
    }

    console.log('Création de la commande dans la base de données...')
    
    const order = await createOrder({
      user_id: body.user_id,
      order_number: body.order_number,
      total: body.total,
      status: body.status || 'pending',
      shipping_address: body.shipping_address,
      payment_method: body.payment_method,
      estimated_delivery: new Date(body.estimated_delivery),
    })

    console.log('Commande créée avec succès:', order)

    // Add order items if provided
    if (body.items && Array.isArray(body.items)) {
      console.log('Ajout des articles de la commande...')
      for (const item of body.items) {
        console.log('Ajout de l\'article:', item)
        await addOrderItem({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price,
        })
      }
      console.log('Tous les articles ont été ajoutés')
    }

    console.log('Commande complétée avec succès')
    
    return NextResponse.json(
      {
        success: true,
        data: order,
        message: 'Commande créée avec succès'
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erreur détaillée lors de la création de commande:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : undefined
    })
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create order',
        details: process.env.NODE_ENV === 'development' ? {
          stack: error instanceof Error ? error.stack : undefined
        } : undefined
      },
      { status: 500 }
    )
  }
}
