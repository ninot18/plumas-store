"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface LikedProduct {
  id: number
  name: string
  price: string
  image: string
  rating: number
  reviews: number
  category?: string
  description?: string
  likedAt: number
}

interface LikedProductsContextType {
  likedProducts: LikedProduct[]
  isLiked: (productId: number) => boolean
  toggleLike: (product: Omit<LikedProduct, "likedAt">) => void
  removeLike: (productId: number) => void
  clearAllLikes: () => void
  getLikedProducts: (limit?: number) => LikedProduct[]
}

const LikedProductsContext = createContext<LikedProductsContextType | undefined>(undefined)

// Cookie utilities
const setCookie = (name: string, value: string, days = 365) => {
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

export function LikedProductsProvider({ children }: { children: ReactNode }) {
  const [likedProducts, setLikedProducts] = useState<LikedProduct[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load liked products from cookies on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedLikes = getCookie("plumas-liked-products")
        if (savedLikes) {
          const parsedLikes = JSON.parse(decodeURIComponent(savedLikes))
          // Sort by likedAt timestamp (most recent first)
          const sortedLikes = parsedLikes.sort((a: LikedProduct, b: LikedProduct) => b.likedAt - a.likedAt)
          setLikedProducts(sortedLikes)
        }
      } catch (error) {
        console.error("Error loading liked products from cookies:", error)
        // Clear corrupted cookie
        deleteCookie("plumas-liked-products")
      } finally {
        setIsInitialized(true)
      }
    }
  }, [])

  // Save liked products to cookies whenever they change (but only after initialization)
  useEffect(() => {
    if (isInitialized && typeof window !== "undefined") {
      try {
        if (likedProducts.length > 0) {
          const encodedData = encodeURIComponent(JSON.stringify(likedProducts))
          setCookie("plumas-liked-products", encodedData, 365) // 1 year expiry
        } else {
          deleteCookie("plumas-liked-products")
        }
      } catch (error) {
        console.error("Error saving liked products to cookies:", error)
      }
    }
  }, [likedProducts, isInitialized])

  const isLiked = (productId: number): boolean => {
    return likedProducts.some((product) => product.id === productId)
  }

  const toggleLike = (product: Omit<LikedProduct, "likedAt">) => {
    setLikedProducts((currentLikes) => {
      const existingIndex = currentLikes.findIndex((item) => item.id === product.id)

      if (existingIndex >= 0) {
        // Remove from likes
        return currentLikes.filter((item) => item.id !== product.id)
      } else {
        // Add to likes
        const likedProduct: LikedProduct = {
          ...product,
          likedAt: Date.now(),
        }
        return [likedProduct, ...currentLikes]
      }
    })
  }

  const removeLike = (productId: number) => {
    setLikedProducts((currentLikes) => currentLikes.filter((item) => item.id !== productId))
  }

  const clearAllLikes = () => {
    setLikedProducts([])
  }

  const getLikedProducts = (limit?: number) => {
    const sortedProducts = [...likedProducts].sort((a, b) => b.likedAt - a.likedAt)
    return limit ? sortedProducts.slice(0, limit) : sortedProducts
  }

  return (
    <LikedProductsContext.Provider
      value={{
        likedProducts,
        isLiked,
        toggleLike,
        removeLike,
        clearAllLikes,
        getLikedProducts,
      }}
    >
      {children}
    </LikedProductsContext.Provider>
  )
}

export function useLikedProducts() {
  const context = useContext(LikedProductsContext)
  if (context === undefined) {
    throw new Error("useLikedProducts must be used within a LikedProductsProvider")
  }
  return context
}
