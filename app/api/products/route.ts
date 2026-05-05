import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Mapping des images par catégorie
const categoryImages: { [key: string]: string } = {
  "Câbles": "/electrical-cable-wire.jpg",
  "Boîtiers": "/junction-box-electrical.jpg",
  "Prises": "/electrical-outlet-socket.jpg",
  "Protection": "/circuit-breaker-electrical.jpg",
  "Interrupteurs": "/light-switch-electrical.jpg",
  "Éclairage": "/led-light-bulb.jpg",
  "Outils": "/professional-electrician-tools-equipment.jpg",
}

// Fonction pour obtenir l'image par catégorie
function getImageByCategory(category: string): string {
  return categoryImages[category] || "/placeholder.svg"
}

// Simulation des produits personnels (à remplacer par une vraie base de données)
let personalProducts: any[] = [
  {
    id: "personal_1",
    name: "Mon Smartphone Personnel",
    description: "Smartphone que je vends",
    price: 25000,
    category: "Téléphones",
    stockQuantity: 1,
    imageUrl: "/placeholder.svg",
    rating: 4.5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPersonal: true,
    sellerId: "user1",
  },
  {
    id: "personal_2",
    name: "Ordinateur Portable Gaming",
    description: "PC gaming en excellent état",
    price: 80000,
    category: "Ordinateurs",
    stockQuantity: 1,
    imageUrl: "/placeholder.svg",
    rating: 4.8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPersonal: true,
    sellerId: "user1",
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const includePersonal = searchParams.get('includePersonal') === 'true'
    const sellerId = searchParams.get('sellerId') // Filter by seller if provided

    let products: any[] = []

    // Récupérer les produits de la base de données
    try {
      // Build where clause for filtering by seller
      const whereClause: any = {}
      if (sellerId) {
        whereClause.sellerId = sellerId
        console.log(`Fetching products for seller: ${sellerId}`)
      }

      const dbProducts = await prisma.product.findMany({
        where: whereClause,
        include: {
          seller: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      })
      
      console.log(`Found ${dbProducts.length} products for seller ${sellerId}`)

      // Transformer les produits de la DB pour correspondre au format attendu
      products = dbProducts.map(product => ({
        id: product.id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stockQuantity: product.stockQuantity,
        imageUrl: product.imageUrl || getImageByCategory(product.category),
        rating: 4.5, // Valeur par défaut, peut être calculée plus tard
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
        isPersonal: false,
        sellerId: product.sellerId?.toString(),
        seller: product.seller
      }))
    } catch (dbError) {
      console.error('Erreur lors de la récupération des produits de la DB:', dbError)
      // Continuer avec les produits statiques si la DB échoue
    }

    // Ajouter les produits personnels simulés si demandé
    if (includePersonal) {
      // Adapter le format des produits personnels pour correspondre à l'interface
      const adaptedPersonalProducts = personalProducts.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
        stockQuantity: p.stockQuantity,
        imageUrl: p.imageUrl,
        rating: p.rating,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
        isPersonal: true,
        sellerId: p.sellerId,
      }))

      products = [...products, ...adaptedPersonalProducts]
    }

    // Appliquer les filtres de recherche
    if (search) {
      const searchLower = search.toLowerCase()
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      )
    }

    // Appliquer le filtre de catégorie
    if (category) {
      products = products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
      )
    }

    return NextResponse.json({
      success: true,
      data: products,
      count: products.length,
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, price, category, stockQuantity, imageUrl, rating } = body

    if (!name || !price || !category) {
      return NextResponse.json(
        {
          success: false,
          error: 'Name, price, and category are required',
        },
        { status: 400 }
      )
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        stockQuantity: parseInt(stockQuantity) || 0,
        imageUrl,
        rating: rating ? parseFloat(rating) : null,
        sellerId: "admin", // Temporary seller ID for admin-created products
      } as any,
    })

    return NextResponse.json({
      success: true,
      data: product,
    })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create product',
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
          error: 'Product ID is required',
        },
        { status: 400 }
      )
    }

    await prisma.product.delete({
      where: { id },
    })

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete product',
      },
      { status: 500 }
    )
  }
}
