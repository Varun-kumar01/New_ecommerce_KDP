import { pool } from '../config/db.js'

export const getAllProducts = async () => {
  const [rows] = await pool.execute(
    'SELECT id, name, price, category FROM products ORDER BY id DESC',
  )
  return rows
}
