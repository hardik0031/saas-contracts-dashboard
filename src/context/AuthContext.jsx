import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [jwt, setJwt] = useState(() => localStorage.getItem('mock_jwt'))
  const [user, setUser] = useState(() => localStorage.getItem('mock_user') || null)

  useEffect(() => {
    if (jwt) localStorage.setItem('mock_jwt', jwt)
    else localStorage.removeItem('mock_jwt')
  }, [jwt])

  useEffect(() => {
    if (user) localStorage.setItem('mock_user', user)
    else localStorage.removeItem('mock_user')
  }, [user])

  const login = (username, password) => {
    if (password === 'test123') {
      const token = 'mock-jwt-' + Math.random().toString(36).slice(2)
      setJwt(token)
      setUser(username)
      return { ok: true }
    }
    return { ok: false, message: 'Invalid password' }
  }

  const logout = () => {
    setJwt(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ jwt, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
