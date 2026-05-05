import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { name, description, price, category, stockQuantity, imageUrl, userId } = await request.json()

    // Validation des données
    if (!name || !price || !category || !userId) {
      return NextResponse.json(
        { success: false, error: 'Nom, prix, catégorie et userId sont requis' },
        { status: 400 }
      )
    }

    // Vérifier que l'utilisateur existe et est vendeur
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user || (user as any).role !== 'SELLER') {
      return NextResponse.json(
        { success: false, error: 'Accès refusé. Vous devez être un vendeur.' },
        { status: 403 }
      )
    }

    // Créer le produit
    const product = await prisma.product.create({
      data: {
        name,
        description: description || '',
        price: parseFloat(price),
        category,
        stockQuantity: parseInt(stockQuantity) || 0,
        imageUrl: imageUrl || null,
        sellerId: userId,
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Produit créé avec succès',
      product
    })

  } catch (error) {
    console.error('Erreur lors de la création du produit:', error)
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
