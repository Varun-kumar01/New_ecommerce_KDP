import { create } from 'zustand'
import { loginRequest } from '../services/authService'

const getStoredAuth = () => {
  const raw = localStorage.getItem('kp_auth')
  if (!raw) {
    return { token: '', user: null }
  }
  try {
    return JSON.parse(raw)
  } catch {
    return { token: '', user: null }
  }
}

const persistAuth = (token, user) => {
  localStorage.setItem('kp_auth', JSON.stringify({ token, user }))
}

export const useAuthStore = create((set) => ({
  ...getStoredAuth(),
  isLoading: false,
  error: '',
  login: async (payload) => {
    try {
      set({ isLoading: true, error: '' })
      const response = await loginRequest(payload)
      persistAuth(response.token, response.user)
      set({
        token: response.token,
        user: response.user,
        isLoading: false,
      })
      return response.user
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed'
      set({ isLoading: false, error: message })
      return null
    }
  },
  logout: () => {
    localStorage.removeItem('kp_auth')
    set({ token: '', user: null, error: '' })
  },
}))
