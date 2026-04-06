import { loginUser } from '../services/authService.js'

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const data = await loginUser({ email, password })
    return res.json(data)
  } catch (error) {
    if (error.message === 'Invalid email or password') {
      return res.status(401).json({ message: error.message })
    }
    return next(error)
  }
}
