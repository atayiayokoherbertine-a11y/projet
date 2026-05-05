import { query } from './connection'

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  category: string
  stock_quantity: number
  image_url?: string
  rating?: number
  created_at: Date
  updated_at: Date
}

export async function getAllProducts(): Promise<Product[]> {
  const result = await query('SELECT * FROM products ORDER BY created_at DESC')
  return result.rows
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await query('SELECT * FROM products WHERE id = $1', [id])
  return result.rows[0] || null
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const result = await query('SELECT * FROM products WHERE category = $1 ORDER BY created_at DESC', [category])
  return result.rows
}

export async function searchProducts(searchQuery: string): Promise<Product[]> {
  const result = await query(
    'SELECT * FROM products WHERE name ILIKE $1 OR description ILIKE $1 OR category ILIKE $1 ORDER BY created_at DESC',
    [`%${searchQuery}%`]
  )
  return result.rows
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
  const result = await query(
    `INSERT INTO products (name, description, price, category, stock_quantity, image_url, rating)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [product.name, product.description, product.price, product.category, product.stock_quantity, product.image_url, product.rating]
  )
  return result.rows[0]
}

export async function updateProduct(id: number, product: Partial<Product>): Promise<Product> {
  const fields = []
  const values = []
  let paramCount = 1

  for (const [key, value] of Object.entries(product)) {
    if (key !== 'id' && key !== 'created_at') {
      fields.push(`${key} = $${paramCount}`)
      values.push(value)
      paramCount++
    }
  }

  values.push(id)
  const query_str = `UPDATE products SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`
  const result = await query(query_str, values)
  return result.rows[0]
}

export async function deleteProduct(id: number): Promise<void> {
  await query('DELETE FROM products WHERE id = $1', [id])
}
