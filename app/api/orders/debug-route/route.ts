import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  console.log('=== API ORDERS DEBUG ===')
  
  try {
    // Log de base
    console.log('Méthode:', request.method)
    console.log('URL:', request.url)
    console.log('Headers:', Object.fromEntries(request.headers.entries()))
    
    // Parser le body
    let body
    try {
      body = await request.json()
      console.log('Body reçu:', body)
    } catch (parseError) {
      console.error('Erreur parsing body:', parseError)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid JSON in request body',
          debug: 'Could not parse request body as JSON'
        },
        { status: 400 }
      )
    }

    // Validation simple
    if (!body || typeof body !== 'object') {
      console.error('Body invalide:', body)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid request body',
          debug: 'Body must be a valid JSON object'
        },
        { status: 400 }
      )
    }

    // Simuler une création de commande réussie pour le test
    const mockOrder = {
      id: Math.floor(Math.random() * 1000),
      user_id: body.user_id || 1,
      order_number: body.order_number || `TEST-${Date.now()}`,
      total: body.total || 0,
      status: 'pending',
      shipping_address: body.shipping_address || '',
      payment_method: body.payment_method || 'unknown',
      created_at: new Date().toISOString()
    }

    console.log('Commande simulée créée:', mockOrder)

    // Retourner une réponse réussie
    const response = NextResponse.json(
      {
        success: true,
        data: mockOrder,
        message: 'Commande créée avec succès (mode test)',
        debug: {
          received_body: body,
          created_order: mockOrder
        }
      },
      { status: 201 }
    )

    console.log('Response envoyée:', response)
    return response

  } catch (error) {
    console.error('=== ERREUR CAPTURÉE ===')
    console.error('Type:', typeof error)
    console.error('Nom:', error instanceof Error ? error.name : 'Unknown')
    console.error('Message:', error instanceof Error ? error.message : String(error))
    console.error('Stack:', error instanceof Error ? error.stack : 'No stack')
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        debug: {
          error_type: typeof error,
          error_name: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString()
        }
      },
      { status: 500 }
    )
  }
}
