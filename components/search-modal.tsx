"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Search, X, ShoppingCart, Star } from "lucide-react"
import { PreloadImage } from "./preload-image"
import { useCart } from "@/contexts/cart-context"
import { LoadingButton } from "./loading-spinner"

interface Product {
  id: number
  name: string
  price: string
  image: string
  rating: number
  reviews: number
  category?: string
  description?: string
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  products: Product[]
}

export function SearchModal({ isOpen, onClose, products }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const scrollPositionRef = useRef<number>(0)
  const { addToCart, loadingItemId } = useCart()

  // Lock/unlock body scroll when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      // Store current scroll position
      scrollPositionRef.current = window.scrollY

      // Lock body scroll
      document.body.style.position = "fixed"
      document.body.style.top = `-${scrollPositionRef.current}px`
      document.body.style.left = "0"
      document.body.style.right = "0"
      document.body.style.overflow = "hidden"
    } else {
      // Restore body styles
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.left = ""
      document.body.style.right = ""
      document.body.style.overflow = ""

      // Restore scroll position
      window.scrollTo(0, scrollPositionRef.current)
    }

    // Cleanup function
    return () => {
      if (!isOpen) {
        document.body.style.position = ""
        document.body.style.top = ""
        document.body.style.left = ""
        document.body.style.right = ""
        document.body.style.overflow = ""
      }
    }
  }, [isOpen])

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      // Small delay to ensure modal is fully rendered
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  // Filter products based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredProducts([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)

    // Simulate search delay for better UX
    const searchTimeout = setTimeout(() => {
      const query = searchQuery.toLowerCase().trim()
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category?.toLowerCase().includes(query) ||
          product.description?.toLowerCase().includes(query),
      )
      setFilteredProducts(filtered)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(searchTimeout)
  }, [searchQuery, products])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      return () => document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleProductClick = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={handleBackdropClick} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden my-8">
          {/* Header */}
          <div className="flex items-center p-6 border-b">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Buscar plumas, colores, estilos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-lg"
              />
            </div>
            <button onClick={onClose} className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[60vh]">
            {/* Loading State */}
            {isSearching && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-pink-500 mx-auto mb-4" />
                  <p className="text-gray-600">Buscando productos...</p>
                </div>
              </div>
            )}

            {/* No Query State */}
            {!searchQuery.trim() && !isSearching && (
              <div className="p-8 text-center">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-800 mb-2">Busca tu pluma perfecta</h3>
                <p className="text-gray-600">Escribe el nombre, color o estilo que buscas</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {["Arcoíris", "Dorada", "Rosa", "Azul", "Violeta", "Verde"].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setSearchQuery(suggestion)}
                      className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm hover:bg-pink-200 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results State */}
            {searchQuery.trim() && !isSearching && filteredProducts.length === 0 && (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No encontramos resultados</h3>
                <p className="text-gray-600 mb-4">No hay productos que coincidan con "{searchQuery}"</p>
                <button onClick={() => setSearchQuery("")} className="text-pink-600 hover:text-pink-700 font-medium">
                  Limpiar búsqueda
                </button>
              </div>
            )}

            {/* Results */}
            {filteredProducts.length > 0 && (
              <div className="p-6">
                <p className="text-sm text-gray-600 mb-4">
                  {filteredProducts.length} resultado{filteredProducts.length !== 1 ? "s" : ""} para "{searchQuery}"
                </p>
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:shadow-md transition-all duration-200 group"
                    >
                      <PreloadImage
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover group-hover:scale-105 transition-transform duration-200"
                        preloadOnHover={true}
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-pink-600 transition-colors">
                          {product.name}
                        </h3>

                        <div className="flex items-center mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-600 ml-2">({product.reviews})</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-pink-600">{product.price}</span>
                          <LoadingButton
                            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md text-sm flex items-center gap-2 transform hover:scale-105 transition-all duration-200"
                            isLoading={loadingItemId === product.id}
                            onClick={() => handleProductClick(product)}
                          >
                            {loadingItemId !== product.id && <ShoppingCart className="h-4 w-4" />}
                            {loadingItemId === product.id ? "Agregando..." : "Agregar"}
                          </LoadingButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
