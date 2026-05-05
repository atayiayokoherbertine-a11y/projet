import { query } from './connection'

export interface User {
  id: number
  email: string
  password: string
  first_name?: string
  last_name?: string
  phone?: string
  created_at: Date
  updated_at: Date
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await query('SELECT * FROM users WHERE email = $1', [email])
  return result.rows[0] || null
}

export async function getUserById(id: number): Promise<User | null> {
  const result = await query('SELECT * FROM users WHERE id = $1', [id])
  return result.rows[0] || null
}

export async function createUser(user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
  const result = await query(
    `INSERT INTO users (email, password, first_name, last_name, phone)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [user.email, user.password, user.first_name, user.last_name, user.phone]
  )
  return result.rows[0]
}

export async function updateUser(id: number, user: Partial<User>): Promise<User> {
  const fields = []
  const values = []
  let paramCount = 1

  for (const [key, value] of Object.entries(user)) {
    if (key !== 'id' && key !== 'created_at') {
      fields.push(`${key} = $${paramCount}`)
      values.push(value)
      paramCount++
    }
  }

  values.push(id)
  const query_str = `UPDATE users SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`
  const result = await query(query_str, values)
  return result.rows[0]
}

export async function deleteUser(id: number): Promise<void> {
  await query('DELETE FROM users WHERE id = $1', [id])
}
