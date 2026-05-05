import { query } from './connection'

export interface Order {
  id: number
  user_id: number
  order_number: string
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shipping_address: string
  payment_method: string
  estimated_delivery: Date
  created_at: Date
  updated_at: Date
}

export interface OrderItem {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
  created_at: Date
}

export async function getOrdersByUserId(userId: number): Promise<Order[]> {
  const result = await query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [userId])
  return result.rows
}

export async function getOrderById(id: number): Promise<Order | null> {
  const result = await query('SELECT * FROM orders WHERE id = $1', [id])
  return result.rows[0] || null
}

export async function createOrder(order: Omit<Order, 'id' | 'created_at' | 'updated_at'>): Promise<Order> {
  const result = await query(
    `INSERT INTO orders (user_id, order_number, total, status, shipping_address, payment_method, estimated_delivery)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      order.user_id,
      order.order_number,
      order.total,
      order.status,
      order.shipping_address,
      order.payment_method,
      order.estimated_delivery,
    ]
  )
  return result.rows[0]
}

export async function updateOrder(id: number, order: Partial<Order>): Promise<Order> {
  const fields = []
  const values = []
  let paramCount = 1

  for (const [key, value] of Object.entries(order)) {
    if (key !== 'id' && key !== 'created_at') {
      fields.push(`${key} = $${paramCount}`)
      values.push(value)
      paramCount++
    }
  }

  values.push(id)
  const query_str = `UPDATE orders SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`
  const result = await query(query_str, values)
  return result.rows[0]
}

export async function getOrderItems(orderId: number): Promise<OrderItem[]> {
  const result = await query('SELECT * FROM order_items WHERE order_id = $1', [orderId])
  return result.rows
}

export async function addOrderItem(item: Omit<OrderItem, 'id' | 'created_at'>): Promise<OrderItem> {
  const result = await query(
    `INSERT INTO order_items (order_id, product_id, quantity, price)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [item.order_id, item.product_id, item.quantity, item.price]
  )
  return result.rows[0]
}

export async function deleteOrder(id: number): Promise<void> {
  await query('DELETE FROM order_items WHERE order_id = $1', [id])
  await query('DELETE FROM orders WHERE id = $1', [id])
}
