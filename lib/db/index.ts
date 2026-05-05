import { initializeDatabase } from '@/lib/db/schema'

export async function initDB() {
  try {
    console.log('Initializing database...')
    await initializeDatabase()
    console.log('Database initialized successfully')
  } catch (error) {
    console.error('Failed to initialize database:', error)
  }
}

