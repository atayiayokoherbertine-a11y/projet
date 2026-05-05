import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!id) {
      return NextResponse.json({ success: false, error: 'Product id is required' }, { status: 400 })
    }

    // Attempt to delete the product
    await prisma.product.delete({ where: { id } })

    return NextResponse.json({ success: true, message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json({ success: false, error: 'Failed to delete product' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
