"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  price: string
  image: string
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Omit<CartItem, "quantity">) => Promise<void>
  removeFromCart: (id: number) => Promise<void>
  updateQuantity: (id: number, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  getTotalItems: () => number
  getTotalPrice: () => number
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
  isLoading: boolean
  loadingItemId: number | null
  showCelebration: boolean
  celebrationProduct: string
  triggerCelebration: (productName: string) => void
  resetCelebration: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingItemId, setLoadingItemId] = useState<number | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const [celebrationProduct, setCelebrationProduct] = useState("")
  const [isInitialized, setIsInitialized] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedCart = localStorage.getItem("plumas-cart")
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart)
          setItems(parsedCart)
        }
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      } finally {
        setIsInitialized(true)
      }
    }
  }, [])

  // Save cart to localStorage whenever items change (but only after initialization)
  useEffect(() => {
    if (isInitialized && typeof window !== "undefined") {
      try {
        localStorage.setItem("plumas-cart", JSON.stringify(items))
      } catch (error) {
        console.error("Error saving cart to localStorage:", error)
      }
    }
  }, [items, isInitialized])

  const simulateDelay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms))

  const triggerCelebration = (productName: string) => {
    setCelebrationProduct(productName)
    setShowCelebration(true)
  }

  const resetCelebration = () => {
    setShowCelebration(false)
    setCelebrationProduct("")
  }

  const addToCart = async (product: Omit<CartItem, "quantity">) => {
    setIsLoading(true)
    setLoadingItemId(product.id)

    try {
      await simulateDelay()

      setItems((currentItems) => {
        const existingItem = currentItems.find((item) => item.id === product.id)

        if (existingItem) {
          return currentItems.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        }

        return [...currentItems, { ...product, quantity: 1 }]
      })

      // Trigger celebration animation
      triggerCelebration(product.name)
    } finally {
      setIsLoading(false)
      setLoadingItemId(null)
    }
  }

  const removeFromCart = async (id: number) => {
    setIsLoading(true)
    setLoadingItemId(id)

    try {
      await simulateDelay(400)
      setItems((currentItems) => currentItems.filter((item) => item.id !== id))
    } finally {
      setIsLoading(false)
      setLoadingItemId(null)
    }
  }

  const updateQuantity = async (id: number, quantity: number) => {
    setLoadingItemId(id)

    try {
      await simulateDelay(300)

      if (quantity <= 0) {
        await removeFromCart(id)
        return
      }

      setItems((currentItems) => currentItems.map((item) => (item.id === id ? { ...item, quantity } : item)))
    } finally {
      setLoadingItemId(null)
    }
  }

  const clearCart = async () => {
    setIsLoading(true)

    try {
      await simulateDelay(500)
      setItems([])
    } finally {
      setIsLoading(false)
    }
  }

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace("$", ""))
      return total + price * item.quantity
    }, 0)
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isCartOpen,
        setIsCartOpen,
        isLoading,
        loadingItemId,
        showCelebration,
        celebrationProduct,
        triggerCelebration,
        resetCelebration,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
