import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const password = typeof body.password === 'string' ? body.password : ''

    // Validation des données
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email et mot de passe sont requis' },
        { status: 400 }
      )
    }

    // For testing: if password is 6+ chars, allow login and create user if not exists
    if (password.length >= 6) {
      let user = await prisma.user.findUnique({
        where: { email }
      })

      if (!user) {
        // Create test user - determine role based on email
        const isSeller = email.toLowerCase().includes('vendeur') || email.toLowerCase().includes('seller')
        const role = isSeller ? 'SELLER' : 'USER'
        
        const hashedPassword = await bcrypt.hash(password, 10)
        user = await prisma.user.create({
          data: {
            email,
            password: hashedPassword,
            firstName: 'Test',
            lastName: isSeller ? 'Vendeur' : 'User',
            phone: '0000000000',
            role: role as any
          }
        })
      } else {
        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) {
          return NextResponse.json(
            { success: false, error: 'Email ou mot de passe incorrect' },
            { status: 401 }
          )
        }

        // Update role if user doesn't have one or has wrong one based on email
        const isSeller = email.toLowerCase().includes('vendeur') || email.toLowerCase().includes('seller')
        const correctRole = isSeller ? 'SELLER' : 'USER'
        
        if (!user.role || user.role !== correctRole) {
          user = await prisma.user.update({
            where: { email },
            data: { role: correctRole as any }
          })
        }
      }

      // Retourner les données utilisateur (sans le mot de passe)
      const userData = {
        id: user.id,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      }

      return NextResponse.json({
        success: true,
        message: 'Connexion réussie',
        user: userData
      })
    } else {
      // Normal login for existing users
      const user = await prisma.user.findUnique({
        where: { email }
      })

      if (!user) {
        return NextResponse.json(
          { success: false, error: 'Email ou mot de passe incorrect' },
          { status: 401 }
        )
      }

      // Vérifier le mot de passe
      const isValidPassword = await bcrypt.compare(password, user.password)

      if (!isValidPassword) {
        return NextResponse.json(
          { success: false, error: 'Email ou mot de passe incorrect' },
          { status: 401 }
        )
      }

      // Retourner les données utilisateur (sans le mot de passe)
      const userData = {
        id: user.id,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      }

      return NextResponse.json({
        success: true,
        message: 'Connexion réussie',
        user: userData
      })
    }

  } catch (error) {
    console.error('Erreur lors de la connexion:', error)
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}