  import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, phone, city } = await request.json()

    // Validation des données
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Nom, email et mot de passe sont requis' },
        { status: 400 }
      )
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Un utilisateur avec cet email existe déjà' },
        { status: 400 }
      )
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12)

    // Déterminer le rôle basé sur l'email
    const isSeller = email.toLowerCase().includes('vendeur') || email.toLowerCase().includes('seller')
    const role = isSeller ? 'SELLER' : 'USER'

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName: name.split(' ')[0],
        lastName: name.split(' ').slice(1).join(' ') || null,
        phone: phone || null,
        role: role as any,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        createdAt: true,
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Utilisateur créé avec succès',
      user: {
        ...user,
        name: `${user.firstName} ${user.lastName || ''}`.trim(),
        city: city || null,
        role: user.role,
      }
    })

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error)
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}