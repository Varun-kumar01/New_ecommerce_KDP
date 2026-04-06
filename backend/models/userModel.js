import { pool } from '../config/db.js'

export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password, role FROM users WHERE email = ? LIMIT 1',
    [email],
  )
  return rows[0] || null
}
