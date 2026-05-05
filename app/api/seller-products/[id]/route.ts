import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { id } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    if (!user || (user as any).role !== "SELLER") {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 })
    }

    const productId = id
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        category: true,
        stockQuantity: true,
        imageUrl: true,
        rating: true,
        sellerId: true,
        createdAt: true,
        updatedAt: true
      } as any
    })

    if (!product || (product as any).sellerId !== user.id) {
      return NextResponse.json({ error: "Produit non trouvé" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error("Erreur lors de la récupération du produit:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { id } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    if (!user || (user as any).role !== "SELLER") {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 })
    }

    const productId = id
    const body = await request.json()
    const { name, description, price, category, stockQuantity, imageUrl } = body

    // Vérifier que le produit appartient au vendeur
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        id: true,
        sellerId: true
      } as any
    })

    if (!existingProduct || (existingProduct as any).sellerId !== user.id) {
      return NextResponse.json({ error: "Produit non trouvé" }, { status: 404 })
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        stockQuantity: parseInt(stockQuantity),
        imageUrl
      }
    })

    return NextResponse.json(updatedProduct)
  } catch (error) {
    console.error("Erreur lors de la mise à jour du produit:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { id } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    if (!user || (user as any).role !== "SELLER") {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 })
    }

    const productId = id

    // Vérifier que le produit appartient au vendeur
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        id: true,
        sellerId: true
      } as any
    })

    if (!existingProduct || (existingProduct as any).sellerId !== user.id) {
      return NextResponse.json({ error: "Produit non trouvé" }, { status: 404 })
    }

    await prisma.product.delete({
      where: { id: productId }
    })

    return NextResponse.json({ message: "Produit supprimé avec succès" })
  } catch (error) {
    console.error("Erreur lors de la suppression du produit:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}