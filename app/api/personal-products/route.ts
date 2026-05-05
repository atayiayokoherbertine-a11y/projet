import { NextRequest, NextResponse } from 'next/server'

// Interface pour les produits personnels
interface PersonalProduct {
  id: string
  userId: string
  name: string
  description?: string
  price: number
  category: string
  stockQuantity: number
  imageUrl?: string
  rating?: number
  createdAt: string
  updatedAt: string
}

// Simulation d'une base de données en mémoire
// En production, ceci serait remplacé par une vraie base de données
let personalProducts: PersonalProduct[] = [
  {
    id: "1",
    userId: "user1",
    name: "Mon Smartphone Personnel",
    description: "Smartphone que je vends",
    price: 25000,
    category: "Téléphones",
    stockQuantity: 1,
    imageUrl: "",
    rating: 4.5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    userId: "user1",
    name: "Ordinateur Portable Gaming",
    description: "PC gaming en excellent état",
    price: 80000,
    category: "Ordinateurs",
    stockQuantity: 1,
    imageUrl: "",
    rating: 4.8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'User ID is required',
        },
        { status: 400 }
      )
    }

    const userProducts = personalProducts.filter(product => product.userId === userId)

    return NextResponse.json({
      success: true,
      data: userProducts,
      count: userProducts.length,
    })
  } catch (error) {
    console.error('Error fetching personal products:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch personal products',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, name, description, price, category, stockQuantity, imageUrl, rating } = body

    if (!userId || !name || !price || !category) {
      return NextResponse.json(
        {
          success: false,
          error: 'User ID, name, price, and category are required',
        },
        { status: 400 }
      )
    }

    const newProduct: PersonalProduct = {
      id: Date.now().toString(), // Simple ID generation
      userId,
      name,
      description,
      price: parseFloat(price),
      category,
      stockQuantity: parseInt(stockQuantity) || 1,
      imageUrl,
      rating: rating ? parseFloat(rating) : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    personalProducts.push(newProduct)

    return NextResponse.json({
      success: true,
      data: newProduct,
    })
  } catch (error) {
    console.error('Error creating personal product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create personal product',
      },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const userId = searchParams.get('userId')

    if (!id || !userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product ID and User ID are required',
        },
        { status: 400 }
      )
    }

    const productIndex = personalProducts.findIndex(
      product => product.id === id && product.userId === userId
    )

    if (productIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found or access denied',
        },
        { status: 404 }
      )
    }

    personalProducts.splice(productIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting personal product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete personal product',
      },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const userId = searchParams.get('userId')

    if (!id || !userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product ID and User ID are required',
        },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { name, description, price, category, stockQuantity, imageUrl } = body

    if (!name || !price || !category) {
      return NextResponse.json(
        {
          success: false,
          error: 'Name, price, and category are required',
        },
        { status: 400 }
      )
    }

    const productIndex = personalProducts.findIndex(
      product => product.id === id && product.userId === userId
    )

    if (productIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found or access denied',
        },
        { status: 404 }
      )
    }

    // Mettre à jour le produit
    personalProducts[productIndex] = {
      ...personalProducts[productIndex],
      name,
      description,
      price: parseFloat(price),
      category,
      stockQuantity: parseInt(stockQuantity) || 1,
      imageUrl,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      data: personalProducts[productIndex],
    })
  } catch (error) {
    console.error('Error updating personal product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update personal product',
      },
      { status: 500 }
    )
  }
}