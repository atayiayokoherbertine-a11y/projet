import { NextRequest, NextResponse } from 'next/server'

// Simulation d'annonces pour tester (remplacer par vraie DB plus tard)
let mockAnnonces: any[] = [
  {
    id: "annonce_1",
    title: "Promotion Câbles Électriques",
    description: "Vente flash sur tous les câbles électriques 2.5mm². Qualité professionnelle garantie.",
    imageUrl: "/electrical-cable-wire.jpg",
    price: 20000,
    category: "Électronique",
    location: "Lomé, Togo",
    contactInfo: "+228 90 00 00 00",
    status: "active",
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    sellerId: "user1",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "annonce_2", 
    title: "Outils Électricien Premium",
    description: "Set complet d'outils pour électricien professionnel. Marque premium, barely used.",
    imageUrl: "/professional-electrician-tools-equipment.jpg",
    price: 75000,
    category: "Outillage",
    location: "Adétikopé, Togo",
    contactInfo: "+228 91 00 00 00",
    status: "active",
    expiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    sellerId: "user1",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sellerId = searchParams.get('sellerId')
    const status = searchParams.get('status') // active, inactive, expired
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Filtrer les annonces simulées
    let filteredAnnonces = [...mockAnnonces]
    
    if (sellerId) {
      filteredAnnonces = filteredAnnonces.filter(a => a.sellerId === sellerId)
    }
    
    if (status) {
      filteredAnnonces = filteredAnnonces.filter(a => a.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const paginatedAnnonces = filteredAnnonces.slice(startIndex, startIndex + limit)

    return NextResponse.json({
      success: true,
      data: paginatedAnnonces,
      pagination: {
        page,
        limit,
        total: filteredAnnonces.length,
        pages: Math.ceil(filteredAnnonces.length / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching annonces:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch annonces',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      title, 
      description, 
      imageUrl, 
      price, 
      category, 
      location, 
      contactInfo, 
      expiresAt,
      sellerId 
    } = body

    if (!title || !description || !sellerId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title, description, and seller ID are required',
        },
        { status: 400 }
      )
    }

    // Créer une nouvelle annonce simulée
    const newAnnonce = {
      id: `annonce_${Date.now()}`,
      title,
      description,
      imageUrl: imageUrl || "/placeholder.svg",
      price: price ? parseFloat(price) : null,
      category,
      location,
      contactInfo,
      expiresAt: expiresAt ? new Date(expiresAt) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      sellerId,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    mockAnnonces.push(newAnnonce)

    return NextResponse.json({
      success: true,
      data: newAnnonce,
    })
  } catch (error) {
    console.error('Error creating annonce:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create annonce',
      },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: 'Annonce ID is required',
        },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { title, description, imageUrl, price, category, location, contactInfo, status } = body

    // Trouver et mettre à jour l'annonce simulée
    const annonceIndex = mockAnnonces.findIndex(a => a.id === id)
    
    if (annonceIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: 'Annonce not found',
        },
        { status: 404 }
      )
    }

    const updatedAnnonce = {
      ...mockAnnonces[annonceIndex],
      ...(title && { title }),
      ...(description && { description }),
      ...(imageUrl && { imageUrl }),
      ...(price !== undefined && { price: parseFloat(price) }),
      ...(category && { category }),
      ...(location && { location }),
      ...(contactInfo && { contactInfo }),
      ...(status && { status }),
      updatedAt: new Date().toISOString()
    }

    mockAnnonces[annonceIndex] = updatedAnnonce

    return NextResponse.json({
      success: true,
      data: updatedAnnonce,
    })
  } catch (error) {
    console.error('Error updating annonce:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update annonce',
      },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: 'Annonce ID is required',
        },
        { status: 400 }
      )
    }

    // Supprimer l'annonce simulée
    const annonceIndex = mockAnnonces.findIndex(a => a.id === id)
    
    if (annonceIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: 'Annonce not found',
        },
        { status: 404 }
      )
    }

    mockAnnonces.splice(annonceIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Annonce deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting annonce:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete annonce',
      },
      { status: 500 }
    )
  }
}
