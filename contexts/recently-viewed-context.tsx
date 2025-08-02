"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface RecentlyViewedItem {
  id: number
  name: string
  price: string
  image: string
  rating: number
  reviews: number
  category?: string
  description?: string
  viewedAt: number
}

interface RecentlyViewedContextType {
  items: RecentlyViewedItem[]
  addToRecentlyViewed: (product: Omit<RecentlyViewedItem, "viewedAt">) => void
  clearRecentlyViewed: () => void
  getRecentlyViewed: (limit?: number) => RecentlyViewedItem[]
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined)

const MAX_RECENTLY_VIEWED = 15

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<RecentlyViewedItem[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load recently viewed from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedItems = localStorage.getItem("plumas-recently-viewed")
        if (savedItems) {
          const parsedItems = JSON.parse(savedItems)
          // Sort by viewedAt timestamp (most recent first)
          const sortedItems = parsedItems.sort(
            (a: RecentlyViewedItem, b: RecentlyViewedItem) => b.viewedAt - a.viewedAt,
          )
          setItems(sortedItems)
        }
      } catch (error) {
        console.error("Error loading recently viewed from localStorage:", error)
      } finally {
        setIsInitialized(true)
      }
    }
  }, [])

  // Save recently viewed to localStorage whenever items change (but only after initialization)
  useEffect(() => {
    if (isInitialized && typeof window !== "undefined") {
      try {
        localStorage.setItem("plumas-recently-viewed", JSON.stringify(items))
      } catch (error) {
        console.error("Error saving recently viewed to localStorage:", error)
      }
    }
  }, [items, isInitialized])

  const addToRecentlyViewed = (product: Omit<RecentlyViewedItem, "viewedAt">) => {
    const viewedItem: RecentlyViewedItem = {
      ...product,
      viewedAt: Date.now(),
    }

    setItems((currentItems) => {
      // Remove existing item if it exists
      const filteredItems = currentItems.filter((item) => item.id !== product.id)

      // Add new item to the beginning
      const newItems = [viewedItem, ...filteredItems]

      // Limit to MAX_RECENTLY_VIEWED items
      return newItems.slice(0, MAX_RECENTLY_VIEWED)
    })
  }

  const clearRecentlyViewed = () => {
    setItems([])
  }

  const getRecentlyViewed = (limit?: number) => {
    const sortedItems = [...items].sort((a, b) => b.viewedAt - a.viewedAt)
    return limit ? sortedItems.slice(0, limit) : sortedItems
  }

  return (
    <RecentlyViewedContext.Provider
      value={{
        items,
        addToRecentlyViewed,
        clearRecentlyViewed,
        getRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  )
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext)
  if (context === undefined) {
    throw new Error("useRecentlyViewed must be used within a RecentlyViewedProvider")
  }
  return context
}
