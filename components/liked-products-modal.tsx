"use client"

import type React from "react"

import { useState } from "react"
import { useLikedProducts } from "@/contexts/liked-products-context"
import { useCart } from "@/contexts/cart-context"
import { X, Heart, Trash2, ShoppingCart } from "lucide-react"
import { PreloadImage } from "./preload-image"
import { LoadingButton } from "./loading-spinner"
import { Button } from "@/components/ui/button"

interface LikedProductsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LikedProductsModal({ isOpen, onClose }: LikedProductsModalProps) {
  const { getLikedProducts, clearAllLikes, removeLike } = useLikedProducts()
  const { addToCart, loadingItemId } = useCart()
  const [isClearing, setIsClearing] = useState(false)

  const likedProducts = getLikedProducts()

  if (!isOpen) return null

  const handleClearAll = async () => {
    if (window.confirm("¿Estás seguro de que quieres quitar todos los productos de tus favoritos?")) {
      setIsClearing(true)
      // Add a small delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 500))
      clearAllLikes()
      setIsClearing(false)
    }
  }

  const handleRemoveLike = (productId: number) => {
    removeLike(productId)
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="bg-pink-100 rounded-full w-10 h-10 flex items-center justify-center">
                <Heart className="h-5 w-5 text-pink-600 fill-current" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Productos Favoritos</h2>
                <p className="text-sm text-gray-600">
                  {likedProducts.length} producto{likedProducts.length !== 1 ? "s" : ""} en tus favoritos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {likedProducts.length > 0 && (
                <LoadingButton
                  onClick={handleClearAll}
                  isLoading={isClearing}
                  className="border border-red-300 text-red-600 hover:bg-red-50 px-3 py-2 rounded-md text-sm flex items-center gap-2 bg-transparent"
                >
                  {!isClearing && <Trash2 className="h-4 w-4" />}
                  {isClearing ? "Limpiando..." : "Limpiar Todo"}
                </LoadingButton>
              )}

              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[70vh] p-6">
            {likedProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No tienes productos favoritos</h3>
                <p className="text-gray-600 mb-6">
                  Los productos que marques como favoritos aparecerán aquí para que puedas encontrarlos fácilmente.
                </p>
                <Button onClick={onClose} className="bg-pink-500 hover:bg-pink-600 text-white">
                  Explorar Productos
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {likedProducts.map((item) => (
                  <div
                    key={`${item.id}-${item.likedAt}`}
                    className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-all duration-200 group relative"
                  >
                    {/* Remove from favorites button */}
                    <button
                      onClick={() => handleRemoveLike(item.id)}
                      className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-600 transition-colors z-10"
                      aria-label="Quitar de favoritos"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    <div className="relative mb-4">
                      <PreloadImage
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={200}
                        height={200}
                        className="w-full h-40 object-cover rounded-lg group-hover:scale-105 transition-transform duration-200"
                        preloadOnHover={true}
                      />

                      {/* Time ago badge */}
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        {getTimeAgo(item.likedAt)}
                      </div>

                      {/* Favorite indicator */}
                      <div className="absolute top-2 left-2 bg-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Heart className="h-3 w-3 fill-current" />
                        Favorito
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-pink-600 transition-colors">
                          {item.name}
                        </h3>
                        {item.category && (
                          <span className="inline-block bg-pink-100 text-pink-700 px-2 py-1 rounded-full text-xs">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-pink-600">{item.price}</span>
                        <LoadingButton
                          className="bg-pink-500 hover:bg-pink-600 text-white px-3 py-2 rounded-md text-sm flex items-center gap-2 transform hover:scale-105 transition-all duration-200"
                          isLoading={loadingItemId === item.id}
                          onClick={() =>
                            addToCart({
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                            })
                          }
                        >
                          {loadingItemId !== item.id && <ShoppingCart className="h-4 w-4" />}
                          {loadingItemId === item.id ? "Agregando..." : "Agregar"}
                        </LoadingButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function getTimeAgo(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp

  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) return "Ahora"
  if (minutes < 60) return `${minutes}m`
  if (hours < 24) return `${hours}h`
  if (days < 7) return `${days}d`

  return new Date(timestamp).toLocaleDateString("es-ES", {
    month: "short",
    day: "numeric",
  })
}
