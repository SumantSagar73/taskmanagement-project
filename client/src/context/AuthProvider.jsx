import React, { createContext, useContext, useState, useEffect } from 'react'
import api, { setAuthToken } from '../services/api'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function useAuth() { return useContext(AuthContext) }

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const navigate = useNavigate()

  useEffect(() => {
    if (token) {
      setAuthToken(token)
      // Optionally decode token or fetch profile
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        setUser({ id: payload.id, username: payload.username, email: payload.email, role: payload.role })
      } catch (e) {
        setUser(null)
      }
    } else {
      setAuthToken(null)
      setUser(null)
    }
  }, [token])

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password })
    const t = res.data.token
    localStorage.setItem('token', t)
    setToken(t)
    navigate('/tasks')
  }

  const signup = async ({ username, email, password }) => {
    const res = await api.post('/auth/signup', { username, email, password })
    const t = res.data.token
    localStorage.setItem('token', t)
    setToken(t)
    navigate('/tasks')
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
