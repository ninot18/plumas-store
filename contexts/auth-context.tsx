"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  createdAt: number
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (userData: RegisterData) => Promise<{ success: boolean; message: string }>
  logout: () => void
  updateProfile: (userData: Partial<User>) => Promise<{ success: boolean; message: string }>
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Cookie utilities
const setCookie = (name: string, value: string, days = 30) => {
  if (typeof window === "undefined") return

  const expires = new Date()
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`
}

const getCookie = (name: string): string | null => {
  if (typeof window === "undefined") return null

  const nameEQ = name + "="
  const ca = document.cookie.split(";")

  for (let i = 0; i < ca.length; i++) {
    let c = ca[i]
    while (c.charAt(0) === " ") c = c.substring(1, c.length)
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length)
  }
  return null
}

const deleteCookie = (name: string) => {
  if (typeof window === "undefined") return
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`
}

// Simulate user database in localStorage
const getUsersDB = (): User[] => {
  if (typeof window === "undefined") return []
  try {
    const users = localStorage.getItem("plumas-users-db")
    return users ? JSON.parse(users) : []
  } catch {
    return []
  }
}

const saveUsersDB = (users: User[]) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem("plumas-users-db", JSON.stringify(users))
  } catch (error) {
    console.error("Error saving users database:", error)
  }
}

const generateUserId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user session on mount
  useEffect(() => {
    const loadUserSession = async () => {
      try {
        const sessionToken = getCookie("plumas-session")
        if (sessionToken) {
          const sessionData = JSON.parse(decodeURIComponent(sessionToken))
          const users = getUsersDB()
          const foundUser = users.find((u) => u.id === sessionData.userId)

          if (foundUser && sessionData.expires > Date.now()) {
            setUser(foundUser)
          } else {
            // Session expired or user not found
            deleteCookie("plumas-session")
          }
        }
      } catch (error) {
        console.error("Error loading user session:", error)
        deleteCookie("plumas-session")
      } finally {
        setIsLoading(false)
      }
    }

    loadUserSession()
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const users = getUsersDB()
      const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase())

      if (!foundUser) {
        return { success: false, message: "No existe una cuenta con este email" }
      }

      // In a real app, you'd verify the password hash
      // For demo purposes, we'll accept any password for existing users
      if (password.length < 6) {
        return { success: false, message: "Contraseña incorrecta" }
      }

      // Create session
      const sessionData = {
        userId: foundUser.id,
        expires: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
      }

      setCookie("plumas-session", encodeURIComponent(JSON.stringify(sessionData)), 30)
      setUser(foundUser)

      return { success: true, message: "Inicio de sesión exitoso" }
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, message: "Error al iniciar sesión. Inténtalo de nuevo." }
    }
  }

  const register = async (userData: RegisterData): Promise<{ success: boolean; message: string }> => {
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const users = getUsersDB()

      // Check if user already exists
      const existingUser = users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase())
      if (existingUser) {
        return { success: false, message: "Ya existe una cuenta con este email" }
      }

      // Validate password
      if (userData.password.length < 6) {
        return { success: false, message: "La contraseña debe tener al menos 6 caracteres" }
      }

      // Create new user
      const newUser: User = {
        id: generateUserId(),
        email: userData.email.toLowerCase(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        createdAt: Date.now(),
      }

      // Save to "database"
      users.push(newUser)
      saveUsersDB(users)

      // Create session
      const sessionData = {
        userId: newUser.id,
        expires: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
      }

      setCookie("plumas-session", encodeURIComponent(JSON.stringify(sessionData)), 30)
      setUser(newUser)

      return { success: true, message: "Cuenta creada exitosamente" }
    } catch (error) {
      console.error("Registration error:", error)
      return { success: false, message: "Error al crear la cuenta. Inténtalo de nuevo." }
    }
  }

  const logout = () => {
    deleteCookie("plumas-session")
    setUser(null)
  }

  const updateProfile = async (userData: Partial<User>): Promise<{ success: boolean; message: string }> => {
    if (!user) {
      return { success: false, message: "No hay usuario autenticado" }
    }

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const users = getUsersDB()
      const userIndex = users.findIndex((u) => u.id === user.id)

      if (userIndex === -1) {
        return { success: false, message: "Usuario no encontrado" }
      }

      // Update user data
      const updatedUser = { ...users[userIndex], ...userData }
      users[userIndex] = updatedUser
      saveUsersDB(users)

      setUser(updatedUser)
      return { success: true, message: "Perfil actualizado exitosamente" }
    } catch (error) {
      console.error("Profile update error:", error)
      return { success: false, message: "Error al actualizar el perfil" }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
