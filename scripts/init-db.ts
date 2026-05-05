import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Creating tables...')

  try {
    // Test connection
    const result = await prisma.$queryRaw`SELECT 1`
    console.log('✓ Connected to database')

    // Create users table
    await prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "User" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR(255) UNIQUE NOT NULL,
        "password" VARCHAR(255) NOT NULL,
        "firstName" VARCHAR(255),
        "lastName" VARCHAR(255),
        "phone" VARCHAR(20),
        "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('✓ User table created')

    // Create products table
    await prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "Product" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL,
        "description" TEXT,
        "price" DECIMAL(10, 2) NOT NULL,
        "category" VARCHAR(100),
        "stockQuantity" INT DEFAULT 0,
        "imageUrl" VARCHAR(500),
        "rating" DECIMAL(3, 2),
        "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('✓ Product table created')

    // Create orders table
    await prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "Order" (
        "id" SERIAL PRIMARY KEY,
        "userId" INT REFERENCES "User"("id"),
        "orderNumber" VARCHAR(50) UNIQUE NOT NULL,
        "total" DECIMAL(10, 2) NOT NULL,
        "status" VARCHAR(50) DEFAULT 'pending',
        "shippingAddress" TEXT,
        "paymentMethod" VARCHAR(50),
        "estimatedDelivery" TIMESTAMP,
        "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('✓ Order table created')

    // Create order items table
    await prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "OrderItem" (
        "id" SERIAL PRIMARY KEY,
        "orderId" INT REFERENCES "Order"("id"),
        "productId" INT REFERENCES "Product"("id"),
        "quantity" INT NOT NULL,
        "price" DECIMAL(10, 2) NOT NULL,
        "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('✓ OrderItem table created')

    console.log('\n✓ All tables created successfully!')
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
