"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { AuthService } from "@/lib/auth"

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = AuthService.getStoredUser()
    setUser(storedUser)
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    const authenticatedUser = await AuthService.login(email, password)
    if (authenticatedUser) {
      AuthService.saveSession(authenticatedUser)
      setUser(authenticatedUser)
      return true
    }
    return false
  }

  const logout = () => {
    AuthService.logout()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
